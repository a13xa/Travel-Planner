package com.travelplanner.mapper;

import com.travelplanner.domain.Activity;
import com.travelplanner.dto.request.ActivityRequest;
import com.travelplanner.dto.response.ActivityResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ActivityMapper {

    @Mapping(target = "tripId", source = "trip.id")
    ActivityResponse toResponse(Activity activity);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "trip", ignore = true)
    Activity toEntity(ActivityRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "trip", ignore = true)
    void updateEntity(ActivityRequest request, @MappingTarget Activity activity);
}
