package com.argus.backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "signed")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class SignedModel {

    @Id
    private int version;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String json;

    @Column(name = "signature_b64", columnDefinition = "TEXT", nullable = false)
    private String signatureB64;

}
