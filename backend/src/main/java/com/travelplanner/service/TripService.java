package com.travelplanner.service;

import com.travelplanner.domain.Trip;
import com.travelplanner.domain.User;
import com.travelplanner.dto.request.TripRequest;
import com.travelplanner.dto.response.TripDetailResponse;
import com.travelplanner.dto.response.TripResponse;
import com.travelplanner.exception.ApiException;
import com.travelplanner.mapper.TripMapper;
import com.travelplanner.repository.TripRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TripService {

    private final TripRepository tripRepository;
    private final TripMapper tripMapper;

    public List<TripResponse> getAllTrips(User owner) {
        return tripRepository.findByOwnerOrderByStartDateDesc(owner)
                .stream()
                .map(tripMapper::toResponse)
                .toList();
    }

    public TripDetailResponse getTrip(UUID id, User owner) {
        Trip trip = findTripForOwner(id, owner);
        return tripMapper.toDetailResponse(trip);
    }

    @Transactional
    public TripResponse createTrip(TripRequest request, User owner) {
        Trip trip = tripMapper.toEntity(request);
        trip.setOwner(owner);
        return tripMapper.toResponse(tripRepository.save(trip));
    }

    @Transactional
    public TripResponse updateTrip(UUID id, TripRequest request, User owner) {
        Trip trip = findTripForOwner(id, owner);
        tripMapper.updateEntity(request, trip);
        return tripMapper.toResponse(tripRepository.save(trip));
    }

    @Transactional
    public void deleteTrip(UUID id, User owner) {
        Trip trip = findTripForOwner(id, owner);
        tripRepository.delete(trip);
    }

    Trip findTripForOwner(UUID id, User owner) {
        return tripRepository.findByIdAndOwner(id, owner)
                .orElseThrow(() -> ApiException.notFound("Trip not found"));
    }
}
