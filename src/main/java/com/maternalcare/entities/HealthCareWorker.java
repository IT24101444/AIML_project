package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "health_care_worker")
@Data
@NoArgsConstructor
public class HealthCareWorker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer eld;

    private String workplace;

    @ManyToOne
    @JoinColumn(name = "eld", insertable = false, updatable = false)
    private User user;
}