package com.argus.backend.controller;

import com.argus.backend.service.CheckerService;
import com.argus.backend.service.QueryLogService;
import com.argus.backend.utils.Checker;
import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class CheckerController {

    private final CheckerService checkerService;
    private final QueryLogService queryLogService;

    @PostMapping("/checker")
    public ResponseEntity<Checker.Result> check(@RequestBody String prohibited, HttpServletRequest request) {
        if (prohibited == null || prohibited.isBlank() || prohibited.length() > 2048) {
            queryLogService.record("INVALID_INPUT", request.getRemoteAddr(), true);
            return ResponseEntity.badRequest()
                    .body(new Checker.Result("INVALID_INPUT", "Please provide a link or wallet address."));
        }
        Checker.Result result = checkerService.check(prohibited);
        queryLogService.record(
                result.status(),
                request.getRemoteAddr(),
                false
        );

        return ResponseEntity.ok(result);
    }
}
