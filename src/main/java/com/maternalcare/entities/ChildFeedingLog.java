package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "child_feeding_log")
@Data
@NoArgsConstructor
public class ChildFeedingLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "child_id")
    private Child child;

    private String name;
    private String age;
    private LocalDate date;

    private String feedingType;
    private String feedingTime;
    private String foodSelection;
    private String portionSize;
    private String babyReaction;

    @Column(length = 1000)
    private String notes;
}
