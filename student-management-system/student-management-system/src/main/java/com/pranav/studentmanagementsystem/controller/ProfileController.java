package com.pranav.studentmanagementsystem.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pranav.studentmanagementsystem.dto.ChangePasswordRequest;
import com.pranav.studentmanagementsystem.dto.UserResponseDTO;
import com.pranav.studentmanagementsystem.service.UserService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

// Self-service profile endpoints, available to any authenticated user
// (ADMIN or USER) for their own account.
//
// NOTE: intentionally NOT nested under /auth/** - JwtAuthenticationFilter
// treats every /auth/** path as public and skips authentication for it,
// which would defeat "change my own password" style endpoints.
@RestController
@RequestMapping("/profile")
@SecurityRequirement(name = "Bearer Authentication")
public class ProfileController {

    private final UserService userService;

    public ProfileController(UserService userService) {
        this.userService = userService;
    }

    @Operation(
            summary = "Get my profile",
            description = "Returns the currently authenticated user's own details."
    )
    @ApiResponse(responseCode = "200", description = "Profile fetched successfully")
    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getMyProfile(Authentication authentication) {

        return ResponseEntity.ok(
                userService.getCurrentUser(authentication.getName())
        );
    }

    @Operation(
            summary = "Change my password",
            description = "Updates the currently authenticated user's own password. " +
                    "Requires the current password for confirmation."
    )
    @ApiResponse(responseCode = "200", description = "Password changed successfully")
    @ApiResponse(responseCode = "400", description = "Current password incorrect or new password invalid")
    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            Authentication authentication) {

        userService.changePassword(
                authentication.getName(),
                request.getCurrentPassword(),
                request.getNewPassword()
        );

        return ResponseEntity.ok("Password changed successfully!");
    }
}
