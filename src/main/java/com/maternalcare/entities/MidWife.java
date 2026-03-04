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
    private String licenseNo;
    private String gnDivision;

    @OneToOne
    @MapsId
    @JoinColumn(name = "eld")
    private HealthCareWorker healthCareWorker;
}