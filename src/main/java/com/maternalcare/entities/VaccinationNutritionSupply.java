package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "vaccination_nutrition_supply")
@Data
@NoArgsConstructor
public class VaccinationNutritionSupply {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer itemId;



    private LocalDate exDate;

    private LocalDate mdDate;

    private String details;

    @ManyToOne
    @JoinColumn(name = "eld")
    private Doctor doctor;

    @Column(nullable = false)
    private Integer stock;  // teammate should validate stock >= 0 in service
}