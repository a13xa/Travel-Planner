package com.travelplanner.dto.response;

import java.time.LocalDate;
import java.util.List;

public record WeatherResponse(
        String destination,
        List<DailyForecast> forecast
) {
    public record DailyForecast(
            LocalDate date,
            String condition,
            double tempMin,
            double tempMax,
            int humidity,
            String icon
    ) {}
}
