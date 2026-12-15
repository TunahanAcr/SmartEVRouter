/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Request DTO for creating an EVDriver.
*/
package com.smartev.dto;

import jakarta.validation.constraints.NotBlank;

public record EVDriverRequest(
        @NotBlank(message = "Driver name is required")
        String name,

        @NotBlank(message = "Contact info is required")
        String contactInfo
) {}