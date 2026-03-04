package com.maternalcare.repositories;

import com.maternalcare.entities.Mother;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MotherRepository extends JpaRepository<Mother, Integer> {
    @Query("SELECT m FROM Mother m WHERE m.user.id = :userId")
    Optional<Mother> findByUserId(@Param("userId") Integer userId);

    @Query("SELECT m FROM Mother m WHERE m.user.email = :email")
    Optional<Mother> findByUserEmail(@Param("email") String email);
}