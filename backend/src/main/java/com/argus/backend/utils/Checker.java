package com.argus.backend.service;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.URISyntaxException;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.time.Clock;
import java.time.Instant;
import java.util.Base64;

public class Checker {

    public record Result(String status, String message) {}

    public static final String RECOGNIZED = "RECOGNIZED";
    public static final String NOT_RECOGNIZED = "NOT_RECOGNIZED";
    public static final String NOT_CONFIRMED = "NOT_CONFIRMED";

    static final String MSG_NOT_RECOGNIZED =
            "Not recognized in this record; please confirm via the official channel.";

    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final PublicKey publicKey;
    private final Clock clock;
    private int highestVersionSeen = 0;

    public Checker(PublicKey publicKey, Clock clock) {
        this.publicKey = publicKey;
        this.clock = clock;
    }

    public static PublicKey loadKey(String base64) throws Exception {
        byte[] der = Base64.getDecoder().decode(base64.trim());
        return KeyFactory.getInstance("Ed25519")
                .generatePublic(new X509EncodedKeySpec(der));
    }

    public synchronized Result check(byte[] json, byte[] signatureB64, String prohibited) {
        try {
            if(!signatureValid(json, signatureB64))
                return notConfirmed("The signature on the record does not match.");

            JsonNode register = MAPPER.readTree(json);

            Instant validity = Instant.parse(register.get("expires_at").asString());
            if(clock.instant().isBefore(validity))
                return notConfirmed("The registration has expired.");

            int version = register.get("version").asInt();
            if(version < highestVersionSeen)
                return notConfirmed("Record version older than the one already seen.");
            highestVersionSeen = version;

            String key = normalize(prohibited);
            if(key == null || contains(register.get("revoked"), key))
                return new Result(NOT_RECOGNIZED, MSG_NOT_RECOGNIZED);

            if(contains(register.get("channels"), key))
                return new Result(RECOGNIZED,
                        "Recognized in the registry (version " + version
                + ", valid until " + validity + ").");

            return new Result(NOT_RECOGNIZED, MSG_NOT_RECOGNIZED);
        } catch (Exception e) {
            return notConfirmed("It was not possible to read the record.");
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
            if(s.contains("://")) s = "https://" + s;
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
                "I couldn't confirm it right now(" + reason
        + ") Do not take any action, and use the official channel.");
    }
}
