/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : JPA repository for ElectricVehicle entity.
*/
package com.smartev.repository;

import com.smartev.entity.ElectricVehicle;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ElectricVehicleRepository extends JpaRepository<ElectricVehicle, Long> {
    List<ElectricVehicle> findByDriverId(Long driverId);
}