package com.pranav.studentmanagementsystem.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pranav.studentmanagementsystem.dto.UserResponseDTO;
import com.pranav.studentmanagementsystem.entity.User;
import com.pranav.studentmanagementsystem.repository.UserRepository;
import com.pranav.studentmanagementsystem.security.Role;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // =========================================================
    // ADMIN: USER MANAGEMENT
    // =========================================================

    public List<UserResponseDTO> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public UserResponseDTO updateUserRole(Long id, String newRole, String currentUsername) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (user.getUsername().equals(currentUsername)) {
            throw new IllegalArgumentException("You cannot change your own role.");
        }

        Role role;

        try {
            role = Role.valueOf(newRole.toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException("Role must be either ADMIN or USER.");
        }

        user.setRole(role);
        userRepository.save(user);

        return toDTO(user);
    }

    public void deleteUser(Long id, String currentUsername) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (user.getUsername().equals(currentUsername)) {
            throw new IllegalArgumentException("You cannot delete your own account.");
        }

        userRepository.delete(user);
    }

    // =========================================================
    // PROFILE (SELF-SERVICE)
    // =========================================================

    public UserResponseDTO getCurrentUser(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        return toDTO(user);
    }

    public void changePassword(String username, String currentPassword, String newPassword) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    // =========================================================
    // MAPPER
    // =========================================================

    private UserResponseDTO toDTO(User user) {

        return new UserResponseDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name()
        );
    }
}
