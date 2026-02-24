package com.travelplanner.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record ActivityResponse(
        UUID id,
        UUID tripId,
        String title,
        String description,
        LocalDate date,
        LocalTime startTime,
        LocalTime endTime,
        String locationName,
        BigDecimal latitude,
        BigDecimal longitude,
        String notes,
        Integer orderIndex
) {}
