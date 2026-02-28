package com.maternalcare.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "user_phone_no")
@Data
@NoArgsConstructor
public class UserPhoneNo {

    @Id
    private Integer id;

    private Integer phoneNumber;

    @OneToOne
    @JoinColumn(name = "id", insertable = false, updatable = false)
    private User user;
}