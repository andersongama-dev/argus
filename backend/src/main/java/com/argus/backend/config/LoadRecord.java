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
    CommandLineRunner load(SignedRepository signedRepository) {
        return args -> {
            String json = Files.readString(Path.of("register/register.json"));
            String sig = Files.readString(Path.of("register/register.sig")).trim();
            int versao = 1;
            signedRepository.save(new SignedModel(versao, json, sig));
        };
    }
}
