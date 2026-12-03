package com.argus.backend.utils;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.time.Clock;
import java.time.Instant;
import java.util.Base64;

public class Checker {

    public record Result(String status, String message) {}

    public static final String RECOGNIZED = "RECONHECIDO";
    public static final String NOT_RECOGNIZED = "NÃO_RECONHECIDO";
    public static final String NOT_CONFIRMED = "NÃO_RECONHECIDO";

    static final String MSG_NOT_RECOGNIZED =
            "Não reconhecido neste registro; confirme pelo canal oficial.";

    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final PublicKey publicKey;
    private final Clock clock;
    private final Path versionFile;
    private int highestVersionSeen;

    public Checker(PublicKey publicKey, Clock clock, Path versionFile) {
        this.publicKey = publicKey;
        this.clock = clock;
        this.versionFile = versionFile;
        this.highestVersionSeen = readVersion();
    }

    private int readVersion() {
        try {
            return Integer.parseInt(Files.readString(versionFile).trim());
        } catch (Exception e) {
            return 0;
        }
    }

    private void saveVersion(int version) {
        try {
            Path parent = versionFile.getParent();
            if (parent != null) Files.createDirectories(parent);
            Files.writeString(versionFile, String.valueOf(version));
        } catch (IOException e) {
            // não derruba a consulta; em produção, registrar o erro
        }
    }

    public static PublicKey loadKey(String base64) throws Exception {
        byte[] der = Base64.getDecoder().decode(base64.trim());
        return KeyFactory.getInstance("Ed25519")
                .generatePublic(new X509EncodedKeySpec(der));
    }

    public synchronized Result check(byte[] json, byte[] signatureB64, String prohibited) {
        try {
            if(!signatureValid(json, signatureB64))
                return notConfirmed("A assinatura do registro não confere");

            JsonNode register = MAPPER.readTree(json);

            Instant validity = Instant.parse(register.get("expires_at").asString());
            if(!clock.instant().isBefore(validity))
                return notConfirmed("O registro expirou");

            int version = register.get("version").asInt();
            if(version < highestVersionSeen)
                return notConfirmed("A versão do registro é mais antiga que a já vista");
            if (version > highestVersionSeen) {
                highestVersionSeen = version;
                saveVersion(version);
            }

            String key = normalize(prohibited);
            if(key == null || contains(register.get("revoked"), key))
                return new Result(NOT_RECOGNIZED, MSG_NOT_RECOGNIZED);

            if(contains(register.get("channels"), key))
                return new Result(RECOGNIZED,
                        "Reconhecido no registro (versão " + version
                + ", válido até " + validity + ").");

            return new Result(NOT_RECOGNIZED, MSG_NOT_RECOGNIZED);
        } catch (Exception e) {
            return notConfirmed("Não foi possível ler o registro");
        }
    }

    private boolean signatureValid(byte[] json, byte[] signatureB64) {
        try {
            Signature s = Signature.getInstance("Ed25519");
            s.initVerify(publicKey);
            s.update(json);
            byte[] signature = Base64.getDecoder().decode(new String(signatureB64).trim());
            return s.verify(signature);
        } catch (Exception e) {
            return false;
        }
    }

    static String normalize(String prohibited) {
        if(prohibited == null) return null;
        String s = prohibited.trim().toLowerCase();
        if(s.matches("0x[0-9a-f]{40}")) return s;
        try {
            if(!s.contains("://")) s = "https://" + s;
            String host = new URI(s).getHost();
            if(host == null) return null;
            return host.endsWith(".") ? host.substring(0, host.length() - 1) : host;
        } catch (URISyntaxException e) {
            return null;
        }
    }

    private static boolean contains(JsonNode list, String key) {
        if(list == null) return false;
        for(JsonNode item : list) {
            if(item.get("value").asString().toLowerCase().equals(key)) return true;
        }
        return false;
    }

    private static Result notConfirmed(String reason) {
        return new Result(NOT_CONFIRMED,
                "Não foi possível confirmar agora (" + reason
                        + "). Não realize nenhuma ação e utilize o canal oficial.");
    }
}
