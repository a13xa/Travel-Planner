package com.travelplanner.repository;

import com.travelplanner.domain.Trip;
import com.travelplanner.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TripRepository extends JpaRepository<Trip, UUID> {

    List<Trip> findByOwnerOrderByStartDateDesc(User owner);

    Optional<Trip> findByIdAndOwner(UUID id, User owner);

    long countByOwner(User owner);

    long countByOwnerAndStartDateAfter(User owner, LocalDate date);

    // Trips starting in the next 90 days, ordered by start date
    @Query("SELECT t FROM Trip t WHERE t.owner = :owner AND t.startDate > :today ORDER BY t.startDate ASC")
    List<Trip> findUpcomingTrips(User owner, LocalDate today);
}
