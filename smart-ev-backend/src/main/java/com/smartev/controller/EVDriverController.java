/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : REST controller exposing CRUD endpoints for EVDriver and ElectricVehicle.
*/
package com.smartev.controller;

import com.smartev.dto.EVDriverRequest;
import com.smartev.dto.EVDriverResponse;
import com.smartev.dto.ElectricVehicleRequest;
import com.smartev.dto.ElectricVehicleResponse;
import com.smartev.service.EVDriverService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
public class EVDriverController {

    private final EVDriverService driverService;

    @PostMapping
    public ResponseEntity<EVDriverResponse> createDriver(@Valid @RequestBody EVDriverRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(driverService.createDriver(request));
    }

    @GetMapping("/{driverId}")
    public ResponseEntity<EVDriverResponse> getDriver(@PathVariable Long driverId) {
        return ResponseEntity.ok(driverService.getDriverById(driverId));
    }

    @PostMapping("/{driverId}/vehicles")
    public ResponseEntity<ElectricVehicleResponse> addVehicle(
            @PathVariable Long driverId,
            @Valid @RequestBody ElectricVehicleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(driverService.addVehicleToDriver(driverId, request));
    }

    @GetMapping("/{driverId}/vehicles")
    public ResponseEntity<List<ElectricVehicleResponse>> getVehicles(@PathVariable Long driverId) {
        return ResponseEntity.ok(driverService.getVehiclesByDriver(driverId));
    }
}