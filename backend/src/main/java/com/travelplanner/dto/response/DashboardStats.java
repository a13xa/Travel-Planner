package com.travelplanner.dto.response;

import java.util.List;

public record DashboardStats(
        long totalTrips,
        long upcomingTrips,
        long totalActivities,
        List<TripResponse> nextTrips
) {}
