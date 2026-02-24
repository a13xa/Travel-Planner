package com.travelplanner.service;

import com.travelplanner.domain.User;
import com.travelplanner.dto.response.DashboardStats;
import com.travelplanner.dto.response.TripResponse;
import com.travelplanner.mapper.TripMapper;
import com.travelplanner.repository.ActivityRepository;
import com.travelplanner.repository.TripRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final TripRepository tripRepository;
    private final ActivityRepository activityRepository;
    private final TripMapper tripMapper;

    public DashboardStats getStats(User owner) {
        LocalDate today = LocalDate.now();

        long totalTrips = tripRepository.countByOwner(owner);
        long upcomingTrips = tripRepository.countByOwnerAndStartDateAfter(owner, today);

        var allTrips = tripRepository.findByOwnerOrderByStartDateDesc(owner);
        long totalActivities = activityRepository.countByTripIn(allTrips);

        List<TripResponse> nextTrips = tripRepository.findUpcomingTrips(owner, today)
                .stream()
                .limit(3)
                .map(tripMapper::toResponse)
                .toList();

        return new DashboardStats(totalTrips, upcomingTrips, totalActivities, nextTrips);
    }
}
