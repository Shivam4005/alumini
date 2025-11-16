package com.sih2025.alumini.dto;

public class SignupRequest {
    // Common
    public String firstName;
    public String lastName;
    public String email;
    public String password;
    public String phone;
    public String role;

    // Alumni fields
    public String jobTitle;
    public String companyName;
    public Integer experience;

    // Student fields
    public String rollNumber;
    public String course;
    public Integer yearOfStudy;

    // Faculty fields
    public String department;
    public String designation;
}
