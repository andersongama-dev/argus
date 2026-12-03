package com.argus.backend.controller;

import com.argus.backend.service.CheckerService;
import com.argus.backend.service.QueryLogService;
import com.argus.backend.utils.Checker;
import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class CheckerController {

    private final CheckerService checkerService;
    private final QueryLogService queryLogService;

    @PostMapping("/checker")
    public Checker.Result check(@RequestBody String prohibited, HttpServletRequest request) {
        if (prohibited.length() > 2048) {
            queryLogService.record("INVALID_INPUT", request.getRemoteAddr(), true);
            return new Checker.Result(Checker.NOT_RECOGNIZED, "Invalid input.");
        }
        Checker.Result result = checkerService.check(prohibited);
        queryLogService.record(result.status(), request.getRemoteAddr(), false);
        return result;
    }
}
