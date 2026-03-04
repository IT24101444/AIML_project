package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "mother")
@Data
@NoArgsConstructor
public class Mother {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String pregnacyStatus;

    @Column(nullable = false)
    private String bloodGroup;

    private LocalDate expcDueDate;

    @ManyToOne
    @JoinColumn(name = "rId")
    private HealthRecord healthRecord;


}