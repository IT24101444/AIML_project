package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor


public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false,length = 100)
    private String name;

    @Column(nullable = false, unique = true ,length = 150)
    private String email;

    @Column(unique = true)
    private String phoneNumber;

    @OneToOne(mappedBy = "user")
    private Mother mother;
}