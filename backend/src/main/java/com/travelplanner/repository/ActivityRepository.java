package com.travelplanner.repository;

import com.travelplanner.domain.Activity;
import com.travelplanner.domain.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ActivityRepository extends JpaRepository<Activity, UUID> {

    List<Activity> findByTripOrderByDateAscOrderIndexAsc(Trip trip);

    Optional<Activity> findByIdAndTrip(UUID id, Trip trip);

    long countByTripIn(List<Trip> trips);

    @Query("SELECT a FROM Activity a WHERE a.trip.id = :tripId ORDER BY a.date ASC, a.orderIndex ASC")
    List<Activity> findByTripIdOrdered(UUID tripId);

    @Modifying
    @Query("UPDATE Activity a SET a.orderIndex = :orderIndex WHERE a.id = :id")
    void updateOrderIndex(UUID id, int orderIndex);
}
