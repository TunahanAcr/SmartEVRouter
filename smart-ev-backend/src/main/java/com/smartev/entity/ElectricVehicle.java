/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Entity representing an electric vehicle with battery capacity, state of charge, and consumption rate.
*/
package com.smartev.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

@Entity
@Table(name = "electric_vehicles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ElectricVehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Battery capacity is required")
    @Positive(message = "Battery capacity must be positive")
    @Column(nullable = false)
    private Double batteryCapacity; // kWh

    @NotNull(message = "Current SoC is required")
    @Min(value = 0, message = "Current SoC must be at least 0")
    @Max(value = 100, message = "Current SoC cannot exceed 100")
    @Column(nullable = false)
    private Double currentSoC; // percentage (0 - 100)

    @NotNull(message = "Consumption rate is required")
    @Positive(message = "Consumption rate must be positive")
    @Column(nullable = false)
    private Double consumptionRate; // kWh per 100 km

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id", nullable = false)
    private EVDriver driver;
}