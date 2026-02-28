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

    private LocalDateTime timeStamp;

    private String type;

    private String message;

    @ManyToOne
    @JoinColumn(name = "eld")
    private Doctor doctor;
}