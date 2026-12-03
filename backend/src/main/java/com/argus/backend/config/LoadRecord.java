package com.argus.backend.config;

import com.argus.backend.model.SignedModel;
import com.argus.backend.repository.SignedRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.nio.file.Files;
import java.nio.file.Path;

@Configuration
public class LoadRecord {

    @Bean
    CommandLineRunner loadRegister(SignedRepository repo) {
        return args -> {
            String json = Files.readString(Path.of("register/register.json"));
            String sig = Files.readString(Path.of("register/register.sig")).trim();
            int version = new tools.jackson.databind.ObjectMapper()
                    .readTree(json).get("version").asInt();

            if (!repo.existsById(version)) {
                repo.save(new SignedModel(version, json, sig));
            }
        };
    }
}
