package com.maternalcare.repositories;

import com.maternalcare.entities.ChildFeedingLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChildFeedingLogRepository extends JpaRepository<ChildFeedingLog, Integer> {
    List<ChildFeedingLog> findByChildId(Integer childId);
}
