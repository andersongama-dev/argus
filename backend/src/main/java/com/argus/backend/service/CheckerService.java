package com.argus.backend.service;

import com.argus.backend.repository.SignedRepository;
import com.argus.backend.utils.Checker;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;

@Service
@AllArgsConstructor
public class CheckerService {

    private final Checker checker;
    private final SignedRepository signedRepository;

    public Checker.Result check(String prohibited) {
        var register = signedRepository.findTopByOrderByVersionDesc();
        if(register.isEmpty()) {
            return new Checker.Result(Checker.NOT_CONFIRMED,
            "Não consigo confirmar isso neste momento. Utilize o canal oficial.");
        }

        var r = register.get();
        return checker.check(
                r.getJson().getBytes(StandardCharsets.UTF_8),
                r.getSignatureB64().getBytes(StandardCharsets.UTF_8),
                prohibited);
    }
}
