package com.maternalcare.repositories;

import com.maternalcare.entities.Views;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ViewsRepository extends JpaRepository<Views, Integer> {

}