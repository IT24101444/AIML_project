package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "alert")
@Data
@NoArgsConstructor
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer alertId;

    @Column(nullable = false, updatable = false)
    private LocalDateTime timeStamp = LocalDateTime.now();

    @Column(length = 50)
    private String type;

    @Column(length = 500)
    private String message;

    @ManyToOne
    @JoinColumn(name = "eld")
    private Doctor doctor;
}