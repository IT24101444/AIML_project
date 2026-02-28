package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "mid_wife")
@Data
@NoArgsConstructor
public class MidWife {

    @Id
    private Integer eld;

    private String assignedArea;

    @OneToOne
    @JoinColumn(name = "eld", insertable = false, updatable = false)
    private HealthCareWorker healthCareWorker;
}