package com.travelplanner.service;

import com.travelplanner.domain.Activity;
import com.travelplanner.domain.Trip;
import com.travelplanner.domain.User;
import com.travelplanner.dto.request.ActivityRequest;
import com.travelplanner.dto.request.ReorderRequest;
import com.travelplanner.dto.response.ActivityResponse;
import com.travelplanner.exception.ApiException;
import com.travelplanner.mapper.ActivityMapper;
import com.travelplanner.repository.ActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final ActivityMapper activityMapper;
    private final TripService tripService;

    public List<ActivityResponse> getActivities(UUID tripId, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);
        return activityRepository.findByTripOrderByDateAscOrderIndexAsc(trip)
                .stream()
                .map(activityMapper::toResponse)
                .toList();
    }

    @Transactional
    public ActivityResponse createActivity(UUID tripId, ActivityRequest request, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);

        if (request.date().isBefore(trip.getStartDate()) || request.date().isAfter(trip.getEndDate())) {
            throw ApiException.badRequest("Activity date must be within the trip date range");
        }

        Activity activity = activityMapper.toEntity(request);
        activity.setTrip(trip);

        if (request.orderIndex() == null) {
            long count = activityRepository.findByTripOrderByDateAscOrderIndexAsc(trip)
                    .stream()
                    .filter(a -> a.getDate().equals(request.date()))
                    .count();
            activity.setOrderIndex((int) count);
        }

        return activityMapper.toResponse(activityRepository.save(activity));
    }

    @Transactional
    public ActivityResponse updateActivity(UUID tripId, UUID activityId, ActivityRequest request, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);

        if (request.date().isBefore(trip.getStartDate()) || request.date().isAfter(trip.getEndDate())) {
            throw ApiException.badRequest("Activity date must be within the trip date range");
        }

        Activity activity = activityRepository.findByIdAndTrip(activityId, trip)
                .orElseThrow(() -> ApiException.notFound("Activity not found"));

        activityMapper.updateEntity(request, activity);
        return activityMapper.toResponse(activityRepository.save(activity));
    }

    @Transactional
    public void deleteActivity(UUID tripId, UUID activityId, User owner) {
        Trip trip = tripService.findTripForOwner(tripId, owner);
        Activity activity = activityRepository.findByIdAndTrip(activityId, trip)
                .orElseThrow(() -> ApiException.notFound("Activity not found"));
        activityRepository.delete(activity);
    }

    @Transactional
    public List<ActivityResponse> reorderActivities(UUID tripId, ReorderRequest request, User owner) {
        tripService.findTripForOwner(tripId, owner);

        for (ReorderRequest.ActivityOrder order : request.activities()) {
            activityRepository.updateOrderIndex(order.id(), order.orderIndex());
        }

        return activityRepository.findByTripIdOrdered(tripId)
                .stream()
                .map(activityMapper::toResponse)
                .toList();
    }
}
