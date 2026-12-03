package com.argus.backend.config;

import com.argus.backend.utils.Checker;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;

@Configuration
public class CheckerConfig {

    @Bean
    public Checker checker(@Value("${verifier.public-key}") String keyPath,
                           @Value("${checker.version-file}") String versionFile) throws Exception {
        var key = Checker.loadKey(Files.readString(Path.of(keyPath)));
        return new Checker(key, Clock.systemUTC(), Path.of(versionFile));
    }
}
