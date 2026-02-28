package com.maternalcare.repositories;

import com.maternalcare.entities.MidWife;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MidWifeRepository extends JpaRepository<MidWife, Integer> {

}