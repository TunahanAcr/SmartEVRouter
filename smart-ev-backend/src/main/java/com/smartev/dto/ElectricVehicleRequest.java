/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Request DTO for registering an ElectricVehicle with validation rules.
*/
package com.smartev.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record ElectricVehicleRequest(
        @NotNull(message = "Battery capacity is required")
        @Positive(message = "Battery capacity must be positive")
        Double batteryCapacity,

        @NotNull(message = "Current SoC is required")
        @Min(value = 0, message = "Current SoC must be at least 0")
        @Max(value = 100, message = "Current SoC cannot exceed 100")
        Double currentSoC,

        @NotNull(message = "Consumption rate is required")
        @Positive(message = "Consumption rate must be positive")
        Double consumptionRate
) {}