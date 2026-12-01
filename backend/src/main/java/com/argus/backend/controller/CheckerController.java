package com.argus.backend.controller;

import com.argus.backend.service.CheckerService;
import com.argus.backend.utils.Checker;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class CheckerController {

    private final CheckerService checkerService;

    @PostMapping("/checker")
    public Checker.Result check(@RequestBody String prohibited) {
        if(prohibited.length() > 2048)
            return new Checker.Result(Checker.NOT_RECOGNIZED,
                    "Invalid input.");
        return checkerService.check(prohibited);
    }
}
