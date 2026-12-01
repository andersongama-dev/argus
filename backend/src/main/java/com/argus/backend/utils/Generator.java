package com.argus.backend.utils;

import java.nio.file.Files;
import java.nio.file.Path;
import java.security.*;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.Base64;

public class Generator {

    public static void main(String[] args) throws Exception {
        Files.createDirectories(Path.of("keys"));
        Files.createDirectories(Path.of("register"));
        Path privy = Path.of("keys/privity.b64");
        Path official = Path.of("keys/official.b64");

        if (!Files.exists(privy)) {
            KeyPair kp = KeyPairGenerator.getInstance("Ed25519").generateKeyPair();
            Files.writeString(official, b64(kp.getPublic().getEncoded()));
            Files.writeString(privy, b64(kp.getPrivate().getEncoded()));
            System.out.println("Chaves geradas (descartáveis, só para a demo).");
        }

        PrivateKey primaryKey = KeyFactory.getInstance("Ed25519").generatePrivate(
                new PKCS8EncodedKeySpec(Base64.getDecoder().decode(Files.readString(privy).trim())));

        byte[] json = Files.readAllBytes(Path.of("register/register.json"));
        Signature s = Signature.getInstance("Ed25519");
        s.initSign(primaryKey);
        s.update(json);
        Files.writeString(Path.of("register/register.sig"), b64(s.sign()));
        System.out.println("register.sig gerado.");
    }

    static String b64(byte[] b) { return Base64.getEncoder().encodeToString(b); }
}
