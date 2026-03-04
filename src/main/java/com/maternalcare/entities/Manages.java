package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
//TODO: managers*
@Table(name = "manages")
@Data
@NoArgsConstructor
public class Manages {

    @EmbeddedId
    private ManagesId id;

    @ManyToOne
    @MapsId("eld")
    @JoinColumn(name = "eld")
    private MidWife midWife;

    @ManyToOne
    @MapsId("itemId")
    @JoinColumn(name = "itemId")
    private VaccinationNutritionSupply vaccinationNutritionSupply;
}