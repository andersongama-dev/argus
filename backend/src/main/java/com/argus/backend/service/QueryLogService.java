package com.argus.backend.service;

import com.argus.backend.model.QueryLogModel;
import com.argus.backend.repository.QueryLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.HexFormat;

@Service
public class QueryLogService {
    private static final Logger LOG = LoggerFactory.getLogger(QueryLogService.class);

    private final QueryLogRepository repo;
    private final String salt;

    public QueryLogService(QueryLogRepository repo,
                           @Value("${log.salt}") String salt) {
        this.repo = repo;
        this.salt = salt;
    }

    public void record(String status, String ip, boolean suspicious) {
        try {
            repo.save(new QueryLogModel(status, Instant.now(), hash(ip), suspicious));
            if (suspicious) {
                LOG.warn("SECURITY_ALERT status={} client={}", status, hash(ip));
            }
        } catch (Exception e) {
            LOG.error("Failed to record query log", e);   // log nunca derruba a consulta
        }
    }

    private String hash(String ip) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] d = md.digest((salt + ip).getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(d, 0, 8);      // 16 caracteres bastam
        } catch (Exception e) {
            return "unknown";
        }
    }
}
