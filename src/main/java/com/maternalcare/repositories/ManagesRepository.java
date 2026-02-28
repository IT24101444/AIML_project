package com.maternalcare.repositories;

import com.maternalcare.entities.Manages;
import com.maternalcare.entities.ManagesId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ManagesRepository extends JpaRepository<Manages, ManagesId> {

}