package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "child")
@Data
@NoArgsConstructor
public class Child {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "rId")
    private HealthRecord healthRecord;

    @ManyToOne
    @JoinColumn(name = "cId")
    private ChildRecord childRecord;

    @ManyToOne
    @JoinColumn(name = "motherId")
    private Mother mother;
}