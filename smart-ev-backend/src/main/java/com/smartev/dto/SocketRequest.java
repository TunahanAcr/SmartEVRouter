/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : Request DTO for adding a charging socket to a station
*/
package com.smartev.dto;

import com.smartev.entity.ConnectorType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record SocketRequest(
        @NotNull(message = "Connector type is required (AC or DC)")
        ConnectorType connectorType,
        @NotNull(message = "Max power is required")
        @Positive(message = "Max power must be positive")
        Double maxPower
) {}
