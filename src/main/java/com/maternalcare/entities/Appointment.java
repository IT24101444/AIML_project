package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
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
    private LocalDateTime scheduleDate;

    private String purpose;

    @ManyToOne
    @JoinColumn(name = "eld")
    private Doctor doctor;

    @ManyToOne
    @JoinColumn(name = "motherId")
    private Mother mother;
}