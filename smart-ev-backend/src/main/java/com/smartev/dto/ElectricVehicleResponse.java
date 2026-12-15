/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Response DTO for ElectricVehicle details.
*/
package com.smartev.dto;

public record ElectricVehicleResponse(
        Long id,
        Double batteryCapacity,
        Double currentSoC,
        Double consumptionRate,
        Long driverId
) {}