package com.maternalcare.repositories;

import com.maternalcare.entities.HealthCareWorker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HealthCareWorkerRepository extends JpaRepository<HealthCareWorker, Integer> {

}