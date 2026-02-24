package com.travelplanner.mapper;

import com.travelplanner.domain.Trip;
import com.travelplanner.dto.request.TripRequest;
import com.travelplanner.dto.response.TripDetailResponse;
import com.travelplanner.dto.response.TripResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring", uses = ActivityMapper.class)
public interface TripMapper {

    @Mapping(target = "activityCount", expression = "java(trip.getActivities().size())")
    TripResponse toResponse(Trip trip);

    TripDetailResponse toDetailResponse(Trip trip);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "owner", ignore = true)
    @Mapping(target = "activities", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Trip toEntity(TripRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "owner", ignore = true)
    @Mapping(target = "activities", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntity(TripRequest request, @MappingTarget Trip trip);
}
