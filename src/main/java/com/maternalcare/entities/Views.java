package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

//TODO: remove intermediate tables

@Entity
@Table(name = "views")
@Data
@NoArgsConstructor
public class Views {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "alertId")
    private Alert alert;

    @ManyToOne
    @JoinColumn(name = "motherId")
    private Mother mother;
}