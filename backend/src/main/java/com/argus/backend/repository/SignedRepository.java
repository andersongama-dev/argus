package com.argus.backend.repository;

import com.argus.backend.model.SignedModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SignedRepository extends JpaRepository<SignedModel, Integer> {
    Optional<SignedModel> findTopByOrderByVersionDesc();
}
