package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "mother")
@Data
@NoArgsConstructor
public class Mother {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String pregnancyStatus;

    @Column(nullable = false)
    private String bloodGroup;

    private LocalDate expcDueDate;

    @ManyToOne
    @JoinColumn(name = "rId")
    private HealthRecord healthRecord;

    @OneToOne
    @JoinColumn(name = "user_id")  // Link to User table
    private User user;

    @OneToMany(mappedBy = "mother")
    private List<Appointment> appointments;

    @OneToMany(mappedBy = "mother")
    private List<Child> children;

}