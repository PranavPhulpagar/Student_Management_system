package com.pranav.studentmanagementsystem.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pranav.studentmanagementsystem.dto.UpdateRoleRequest;
import com.pranav.studentmanagementsystem.dto.UserResponseDTO;
import com.pranav.studentmanagementsystem.service.UserService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

// ADMIN-only user management: list users, change roles, remove accounts.
@RestController
@RequestMapping("/users")
@SecurityRequirement(name = "Bearer Authentication")
@PreAuthorize("hasRole('ADMIN')")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Operation(
            summary = "List all users",
            description = "Returns every registered user. ADMIN only."
    )
    @ApiResponse(responseCode = "200", description = "Users fetched successfully")
    @ApiResponse(responseCode = "403", description = "Access denied. ADMIN role required.")
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {

        return ResponseEntity.ok(userService.getAllUsers());
    }

    @Operation(
            summary = "Change a user's role",
            description = "Promotes/demotes a user between ADMIN and USER. ADMIN only. " +
                    "You cannot change your own role."
    )
    @ApiResponse(responseCode = "200", description = "Role updated")
    @ApiResponse(responseCode = "400", description = "Invalid role or self role-change attempt")
    @ApiResponse(responseCode = "403", description = "Access denied. ADMIN role required.")
    @ApiResponse(responseCode = "404", description = "User not found")
    @PutMapping("/{id}/role")
    public ResponseEntity<UserResponseDTO> updateUserRole(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRoleRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                userService.updateUserRole(id, request.getRole(), authentication.getName())
        );
    }

    @Operation(
            summary = "Delete a user",
            description = "Removes a user account. ADMIN only. You cannot delete your own account."
    )
    @ApiResponse(responseCode = "200", description = "User deleted")
    @ApiResponse(responseCode = "400", description = "Self-delete attempt")
    @ApiResponse(responseCode = "403", description = "Access denied. ADMIN role required.")
    @ApiResponse(responseCode = "404", description = "User not found")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Long id,
            Authentication authentication) {

        userService.deleteUser(id, authentication.getName());

        return ResponseEntity.ok("User deleted successfully!");
    }
}
