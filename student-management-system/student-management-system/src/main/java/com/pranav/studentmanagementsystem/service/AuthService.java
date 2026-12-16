package com.pranav.studentmanagementsystem.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pranav.studentmanagementsystem.dto.auth.AuthResponse;
import com.pranav.studentmanagementsystem.dto.auth.LoginRequest;
import com.pranav.studentmanagementsystem.dto.auth.RegisterRequest;
import com.pranav.studentmanagementsystem.entity.User;
import com.pranav.studentmanagementsystem.repository.UserRepository;
import com.pranav.studentmanagementsystem.security.Role;
import com.pranav.studentmanagementsystem.security.jwt.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    // =========================================================
    // REGISTER
    // =========================================================

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new IllegalArgumentException(
                    "Username already exists."
            );
        }

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException(
                    "Email already exists."
            );
        }

        User user = new User();

        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Every newly registered account is USER
        user.setRole(Role.USER);

        userRepository.save(user);

        String token = jwtService.generateToken(
                user.getUsername()
        );

        return new AuthResponse(
                token,
                user.getUsername(),
                user.getRole().name()
        );
    }

    // =========================================================
    // LOGIN
    // =========================================================

    public AuthResponse login(LoginRequest request) {

        // Authenticate username + password
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        // Get the ACTUAL user from database
        User user = userRepository
                .findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User not found."
                        )
                );

        // Generate JWT
        String token = jwtService.generateToken(
                user.getUsername()
        );

        // IMPORTANT:
        // Return the actual database role
        return new AuthResponse(
                token,
                user.getUsername(),
                user.getRole().name()
        );
    }
}