package com.maternalcare.repositories;

import com.maternalcare.entities.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {
    List<Appointment> findByMotherId(Integer motherId);

    List<Appointment> findByMotherIdAndStatus(Integer motherId, String status);

    @Query("SELECT a FROM Appointment a WHERE a.mother.id = :motherId AND a.scheduleDate >= :now ORDER BY a.scheduleDate ASC")
    List<Appointment> findUpcomingByMotherId(@Param("motherId") Integer motherId, @Param("now") LocalDateTime now);

    @Query("SELECT a FROM Appointment a WHERE a.mother.id = :motherId AND a.scheduleDate < :now OR a.status = 'MISSED' ORDER BY a.scheduleDate DESC")
    List<Appointment> findPastByMotherId(@Param("motherId") Integer motherId, @Param("now") LocalDateTime now);

    @Query("SELECT a FROM Appointment a WHERE a.doctor.eld = :doctorId AND a.scheduleDate >= :now ORDER BY a.scheduleDate ASC")
    List<Appointment> findUpcomingByDoctorId(@Param("doctorId") Integer doctorId, @Param("now") LocalDateTime now);
}