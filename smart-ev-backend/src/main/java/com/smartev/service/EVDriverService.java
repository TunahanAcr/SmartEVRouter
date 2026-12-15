/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Service layer handling EVDriver and ElectricVehicle business logic.
*/
package com.smartev.service;

import com.smartev.dto.EVDriverRequest;
import com.smartev.dto.EVDriverResponse;
import com.smartev.dto.ElectricVehicleRequest;
import com.smartev.dto.ElectricVehicleResponse;
import com.smartev.entity.EVDriver;
import com.smartev.entity.ElectricVehicle;
import com.smartev.repository.EVDriverRepository;
import com.smartev.repository.ElectricVehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EVDriverService {

    private final EVDriverRepository driverRepository;
    private final ElectricVehicleRepository vehicleRepository;

    public EVDriverResponse createDriver(EVDriverRequest request) {
        EVDriver driver = EVDriver.builder()
                .name(request.name())
                .contactInfo(request.contactInfo())
                .build();
        EVDriver saved = driverRepository.save(driver);
        return toDriverResponse(saved);
    }

    public EVDriverResponse getDriverById(Long driverId) {
        EVDriver driver = driverRepository.findById(driverId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Driver not found: " + driverId));
        return toDriverResponse(driver);
    }

    public ElectricVehicleResponse addVehicleToDriver(Long driverId, ElectricVehicleRequest request) {
        EVDriver driver = driverRepository.findById(driverId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Driver not found: " + driverId));

        ElectricVehicle vehicle = ElectricVehicle.builder()
                .batteryCapacity(request.batteryCapacity())
                .currentSoC(request.currentSoC())
                .consumptionRate(request.consumptionRate())
                .driver(driver)
                .build();

        ElectricVehicle saved = vehicleRepository.save(vehicle);
        return toVehicleResponse(saved);
    }

    public List<ElectricVehicleResponse> getVehiclesByDriver(Long driverId) {
        if (!driverRepository.existsById(driverId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Driver not found: " + driverId);
        }
        return vehicleRepository.findByDriverId(driverId)
                .stream()
                .map(this::toVehicleResponse)
                .toList();
    }

    private EVDriverResponse toDriverResponse(EVDriver driver) {
        List<ElectricVehicleResponse> vehicles = driver.getVehicles()
                .stream()
                .map(this::toVehicleResponse)
                .toList();
        return new EVDriverResponse(driver.getId(), driver.getName(), driver.getContactInfo(), vehicles);
    }

    private ElectricVehicleResponse toVehicleResponse(ElectricVehicle v) {
        return new ElectricVehicleResponse(
                v.getId(),
                v.getBatteryCapacity(),
                v.getCurrentSoC(),
                v.getConsumptionRate(),
                v.getDriver().getId()
        );
    }
}