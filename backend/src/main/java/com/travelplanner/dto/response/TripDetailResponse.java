package com.travelplanner.dto.response;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record TripDetailResponse(
        UUID id,
        String title,
        String description,
        LocalDate startDate,
        LocalDate endDate,
        String destination,
        Instant createdAt,
        Instant updatedAt,
        List<ActivityResponse> activities
) {}
