package com.maternalcare.repositories;

import com.maternalcare.entities.Monitors;
import com.maternalcare.entities.MonitorsId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MonitorsRepository extends JpaRepository<Monitors, MonitorsId> {

}