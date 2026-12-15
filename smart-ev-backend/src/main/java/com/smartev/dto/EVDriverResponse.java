/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Response DTO for EVDriver details including owned vehicles.
*/
package com.smartev.dto;

import java.util.List;

public record EVDriverResponse(
        Long id,
        String name,
        String contactInfo,
        List<ElectricVehicleResponse> vehicles
) {}