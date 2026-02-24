package com.travelplanner.dto.request;

import jakarta.validation.constraints.NotNull;

import java.util.List;
import java.util.UUID;

public record ReorderRequest(
        @NotNull
        List<ActivityOrder> activities
) {
    public record ActivityOrder(
            @NotNull UUID id,
            @NotNull Integer orderIndex
    ) {}
}
