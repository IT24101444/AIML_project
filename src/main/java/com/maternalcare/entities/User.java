package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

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

    private String password;
    private String nic;
    private String dob;
    private String address;

    @OneToOne(mappedBy = "user")
    @JsonIgnore
    private Mother mother;
}