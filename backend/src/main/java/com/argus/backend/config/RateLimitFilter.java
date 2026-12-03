package com.argus.backend.config;

import com.argus.backend.service.QueryLogService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.jspecify.annotations.NonNull;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Clock;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private static final int MAX_REQUESTS = 10;
    private static final long WINDOW_MS = 60_000;

    private record Window(long start, int count) {}

    private final ConcurrentHashMap<String, Window> windows = new ConcurrentHashMap<>();
    private final Clock clock = Clock.systemUTC();
    private final QueryLogService queryLogService;

    public RateLimitFilter(QueryLogService logService) {
        this.queryLogService = logService;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getRequestURI().equals("/checker");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain chain) throws ServletException, IOException {
        long now = clock.millis();
        String ip = request.getRemoteAddr();

        Window w = windows.compute(ip, (k, old) -> {
            if (old == null || now - old.start() >= WINDOW_MS) return new Window(now, 1);
            return new Window(old.start(), old.count() + 1);
        });

        if (w.count() > MAX_REQUESTS) {
            if (w.count() == MAX_REQUESTS + 1) {
                queryLogService.record("RATE_LIMITED", ip, true);
            }
            long retry = Math.max(1, (WINDOW_MS - (now - w.start())) / 1000);
            response.setStatus(429);
            response.setHeader("Retry-After", String.valueOf(retry));
            response.setContentType("application/json");
            response.getWriter().write(
                    "{\"status\":\"RATE_LIMITED\",\"message\":\"Too many requests. Try again later.\"}"
            );
            return;
        }

        if (windows.size() > 10_000) {
            windows.entrySet().removeIf(e -> now - e.getValue().start() >= WINDOW_MS);
        }
        chain.doFilter(request, response);
    }
}
