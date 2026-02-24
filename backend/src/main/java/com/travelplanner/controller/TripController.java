package com.travelplanner.controller;

import com.travelplanner.domain.User;
import com.travelplanner.dto.request.TripRequest;
import com.travelplanner.dto.response.TripDetailResponse;
import com.travelplanner.dto.response.TripResponse;
import com.travelplanner.dto.response.WeatherResponse;
import com.travelplanner.service.ExportService;
import com.travelplanner.service.TripService;
import com.travelplanner.weather.WeatherService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
@Tag(name = "Trips")
public class TripController {

    private final TripService tripService;
    private final ExportService exportService;
    private final WeatherService weatherService;

    @GetMapping
    @Operation(summary = "List all trips for the authenticated user")
    public List<TripResponse> getTrips(@AuthenticationPrincipal User user) {
        return tripService.getAllTrips(user);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get trip details including activities")
    public TripDetailResponse getTrip(@PathVariable UUID id, @AuthenticationPrincipal User user) {
        return tripService.getTrip(id, user);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a new trip")
    public TripResponse createTrip(@Valid @RequestBody TripRequest request, @AuthenticationPrincipal User user) {
        return tripService.createTrip(request, user);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a trip")
    public TripResponse updateTrip(
            @PathVariable UUID id,
            @Valid @RequestBody TripRequest request,
            @AuthenticationPrincipal User user
    ) {
        return tripService.updateTrip(id, request, user);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a trip and all its activities")
    public ResponseEntity<Void> deleteTrip(@PathVariable UUID id, @AuthenticationPrincipal User user) {
        tripService.deleteTrip(id, user);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/export")
    @Operation(summary = "Export a trip as JSON or PDF")
    public ResponseEntity<?> exportTrip(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "json") String format,
            @AuthenticationPrincipal User user
    ) {
        return switch (format.toLowerCase()) {
            case "pdf" -> {
                byte[] pdf = exportService.exportPdf(id, user);
                yield ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"trip-" + id + ".pdf\"")
                        .contentType(MediaType.APPLICATION_PDF)
                        .body(pdf);
            }
            case "json" -> ResponseEntity.ok(exportService.exportJson(id, user));
            default -> ResponseEntity.badRequest().body("Unsupported format: " + format);
        };
    }

    @GetMapping("/{id}/weather")
    @Operation(summary = "Get weather forecast for the trip destination and dates")
    public WeatherResponse getWeather(@PathVariable UUID id, @AuthenticationPrincipal User user) {
        var trip = tripService.getTrip(id, user);
        return weatherService.getForecast(trip.destination(), trip.startDate(), trip.endDate());
    }
}
