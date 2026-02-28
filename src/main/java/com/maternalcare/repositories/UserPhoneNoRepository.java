package com.maternalcare.repositories;

import com.maternalcare.entities.UserPhoneNo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserPhoneNoRepository extends JpaRepository<UserPhoneNo, Integer> {

}