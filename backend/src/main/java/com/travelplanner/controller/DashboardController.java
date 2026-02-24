package com.travelplanner.controller;

import com.travelplanner.domain.User;
import com.travelplanner.dto.response.DashboardStats;
import com.travelplanner.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    @Operation(summary = "Get statistics for the current user's dashboard")
    public DashboardStats getStats(@AuthenticationPrincipal User user) {
        return dashboardService.getStats(user);
    }
}
