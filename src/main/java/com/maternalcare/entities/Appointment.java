package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
// TODO: pluralize table names
@Table(name = "appointment")
@Data
@NoArgsConstructor
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer aId;

    @Column(nullable = false)
    private String status;

    @Column(nullable = false)
    private LocalDate scheduleDate;

    private String purpose;

    @ManyToOne
    @JoinColumn(name = "eld")
    private Doctor doctor;

    @ManyToOne
    @JoinColumn(name = "motherId")
    private Mother mother;
}