package com.argus.backend.repository;

import com.argus.backend.model.QueryLogModel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QueryLogRepository extends JpaRepository<QueryLogModel, Long> {
    long countByStatusAndCreatedAtAfter(String status, java.time.Instant after);
}
