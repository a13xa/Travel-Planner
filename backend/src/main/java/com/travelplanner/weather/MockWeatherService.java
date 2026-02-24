package com.travelplanner.weather;

import com.travelplanner.dto.response.WeatherResponse;
import com.travelplanner.dto.response.WeatherResponse.DailyForecast;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Mock weather service for development. Returns plausible-looking forecast data
 * generated deterministically from the destination string (so the same trip
 * always gets the same "forecast"). Swap this bean out for a real implementation
 * once you have an API key.
 */
@Service
@Primary
public class MockWeatherService implements WeatherService {

    private static final String[] CONDITIONS = {
            "Sunny", "Partly Cloudy", "Overcast", "Light Rain", "Thunderstorm", "Clear"
    };
    private static final String[] ICONS = {
            "sun", "cloud-sun", "cloud", "cloud-rain", "bolt", "moon"
    };

    @Override
    public WeatherResponse getForecast(String destination, LocalDate startDate, LocalDate endDate) {
        // Seed the RNG with destination so results are stable per-destination
        long seed = destination.chars().asLongStream().sum();
        Random rng = new Random(seed);

        List<DailyForecast> forecast = new ArrayList<>();
        LocalDate current = startDate;

        while (!current.isAfter(endDate)) {
            int conditionIdx = rng.nextInt(CONDITIONS.length);
            double baseTemp = 15 + rng.nextDouble() * 20; // 15–35 °C range

            forecast.add(new DailyForecast(
                    current,
                    CONDITIONS[conditionIdx],
                    Math.round((baseTemp - 4 + rng.nextDouble() * 2) * 10.0) / 10.0,
                    Math.round((baseTemp + rng.nextDouble() * 4) * 10.0) / 10.0,
                    40 + rng.nextInt(50),
                    ICONS[conditionIdx]
            ));
            current = current.plusDays(1);
        }

        return new WeatherResponse(destination, forecast);
    }
}
