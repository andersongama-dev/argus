package com.argus.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "query_log")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class QueryLogModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String status;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "client_hash")
    private String clientHash;

    @Column(nullable = false)
    private boolean suspicious;


    public QueryLogModel(String status, Instant createdAt, String clientHash, boolean suspicious) {
        this.status = status;
        this.createdAt = createdAt;
        this.clientHash = clientHash;
        this.suspicious = suspicious;
    }
}
