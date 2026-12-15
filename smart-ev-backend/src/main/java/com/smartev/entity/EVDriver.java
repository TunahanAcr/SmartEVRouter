/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Entity representing an electric vehicle driver in the Smart EV system.
*/
package com.smartev.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ev_drivers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EVDriver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Driver name is required")
    @Column(nullable = false)
    private String name;

    @NotBlank(message = "Contact info is required")
    @Column(nullable = false)
    private String contactInfo;

    @OneToMany(mappedBy = "driver", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ElectricVehicle> vehicles = new ArrayList<>();
}