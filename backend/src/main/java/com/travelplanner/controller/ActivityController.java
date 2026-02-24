package com.travelplanner.controller;

import com.travelplanner.domain.User;
import com.travelplanner.dto.request.ActivityRequest;
import com.travelplanner.dto.request.ReorderRequest;
import com.travelplanner.dto.response.ActivityResponse;
import com.travelplanner.service.ActivityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/trips/{tripId}/activities")
@RequiredArgsConstructor
@Tag(name = "Activities")
public class ActivityController {

    private final ActivityService activityService;

    @GetMapping
    @Operation(summary = "List activities for a trip")
    public List<ActivityResponse> getActivities(
            @PathVariable UUID tripId,
            @AuthenticationPrincipal User user
    ) {
        return activityService.getActivities(tripId, user);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Add an activity to a trip")
    public ActivityResponse createActivity(
            @PathVariable UUID tripId,
            @Valid @RequestBody ActivityRequest request,
            @AuthenticationPrincipal User user
    ) {
        return activityService.createActivity(tripId, request, user);
    }

    @PutMapping("/{activityId}")
    @Operation(summary = "Update an activity")
    public ActivityResponse updateActivity(
            @PathVariable UUID tripId,
            @PathVariable UUID activityId,
            @Valid @RequestBody ActivityRequest request,
            @AuthenticationPrincipal User user
    ) {
        return activityService.updateActivity(tripId, activityId, request, user);
    }

    @DeleteMapping("/{activityId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete an activity")
    public ResponseEntity<Void> deleteActivity(
            @PathVariable UUID tripId,
            @PathVariable UUID activityId,
            @AuthenticationPrincipal User user
    ) {
        activityService.deleteActivity(tripId, activityId, user);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/reorder")
    @Operation(summary = "Bulk update activity order indices (used for drag & drop)")
    public List<ActivityResponse> reorderActivities(
            @PathVariable UUID tripId,
            @Valid @RequestBody ReorderRequest request,
            @AuthenticationPrincipal User user
    ) {
        return activityService.reorderActivities(tripId, request, user);
    }
}
