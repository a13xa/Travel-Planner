package com.travelplanner.weather;

import com.travelplanner.dto.response.WeatherResponse;

import java.time.LocalDate;

public interface WeatherService {

    /**
     * Returns a weather forecast for the given destination and date range.
     * Currently backed by a mock implementation; replace with OpenWeatherMap
     * or similar once an API key is available.
     */
    WeatherResponse getForecast(String destination, LocalDate startDate, LocalDate endDate);
}
