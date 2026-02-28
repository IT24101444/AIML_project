package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "doctor")
@Data
@NoArgsConstructor
public class Doctor {

    @Id
    private Integer eld;

    private Integer licenseNo;

    private String specialization;

    @OneToOne
    @JoinColumn(name = "eld", insertable = false, updatable = false)
    private HealthCareWorker healthCareWorker;
}