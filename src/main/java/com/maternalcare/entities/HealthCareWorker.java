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



    private String workplace;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}