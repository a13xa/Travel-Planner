package com.travelplanner.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

public record ActivityRequest(
        @NotBlank
        String title,

        String description,

        @NotNull
        LocalDate date,

        LocalTime startTime,

        LocalTime endTime,

        String locationName,

        BigDecimal latitude,

        BigDecimal longitude,

        String notes,

        Integer orderIndex
) {}
