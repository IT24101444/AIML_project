package com.maternalcare.repositories;

import com.maternalcare.entities.ChildRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChildRecordRepository extends JpaRepository<ChildRecord, Integer> {

}