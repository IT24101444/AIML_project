package com.maternalcare.repositories;

import com.maternalcare.entities.VaccinationNutritionSupply;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VaccinationNutritionSupplyRepository extends JpaRepository<VaccinationNutritionSupply, Integer> {

}