package com.maternalcare.dto;

import lombok.Data;

@Data
public class MidwifeRegistrationDto {
    private String firstName;
    private String lastName;
    private String id;
    private String email;
    private String contactNumber;
    private String dob;
    private String address;
    private String gnDivision;
    private String licenseNumber;
    private String mohArea;
    private String password;
}
