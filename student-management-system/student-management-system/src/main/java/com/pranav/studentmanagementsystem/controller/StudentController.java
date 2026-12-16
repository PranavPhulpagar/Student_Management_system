package com.pranav.studentmanagementsystem.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.pranav.studentmanagementsystem.dto.StudentRequestDTO;
import com.pranav.studentmanagementsystem.dto.StudentResponseDTO;
import com.pranav.studentmanagementsystem.service.StudentService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/students")
@SecurityRequirement(name = "Bearer Authentication")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // =========================================================
    // ADMIN ONLY
    // =========================================================

    // Add Student
    @Operation(
            summary = "Add a new student",
            description = "Creates a new student record. ADMIN only."
    )
    @ApiResponse(
            responseCode = "201",
            description = "Student created successfully"
    )
    @ApiResponse(
            responseCode = "400",
            description = "Invalid student data"
    )
    @ApiResponse(
            responseCode = "403",
            description = "Access denied. ADMIN role required."
    )
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<StudentResponseDTO> addStudent(
            @Valid @RequestBody StudentRequestDTO request) {

        StudentResponseDTO response = service.addStudent(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Update Student
    @Operation(
            summary = "Update student",
            description = "Updates an existing student. ADMIN only."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Student updated"
    )
    @ApiResponse(
            responseCode = "400",
            description = "Invalid student data"
    )
    @ApiResponse(
            responseCode = "404",
            description = "Student not found"
    )
    @ApiResponse(
            responseCode = "403",
            description = "Access denied. ADMIN role required."
    )
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<StudentResponseDTO> updateStudent(
            @PathVariable int id,
            @Valid @RequestBody StudentRequestDTO request) {

        return ResponseEntity.ok(
                service.updateStudent(id, request)
        );
    }

    // Delete Student
    @Operation(
            summary = "Delete student",
            description = "Deletes a student. ADMIN only."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Student deleted successfully"
    )
    @ApiResponse(
            responseCode = "404",
            description = "Student not found"
    )
    @ApiResponse(
            responseCode = "403",
            description = "Access denied. ADMIN role required."
    )
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(
            @PathVariable int id) {

        service.deleteStudent(id);

        return ResponseEntity.ok(
                "Student Deleted Successfully!"
        );
    }

    // =========================================================
    // ADMIN + USER
    // =========================================================

    // Get All Students
    @Operation(
            summary = "Get all students",
            description = "Returns all students. Available to ADMIN and USER."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Students fetched successfully"
    )
    @GetMapping
    public ResponseEntity<List<StudentResponseDTO>> getAllStudents() {

        return ResponseEntity.ok(
                service.getAllStudents()
        );
    }

    // Search Students
    @Operation(
            summary = "Search students by name",
            description = "Searches students by name. Available to ADMIN and USER."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Search completed"
    )
    @GetMapping("/search")
    public ResponseEntity<List<StudentResponseDTO>> searchStudents(
            @RequestParam String name) {

        return ResponseEntity.ok(
                service.searchStudents(name)
        );
    }

    // Get Student By ID
    @Operation(
            summary = "Get student by ID",
            description = "Returns a student by ID. Available to ADMIN and USER."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Student found"
    )
    @ApiResponse(
            responseCode = "404",
            description = "Student not found"
    )
    @GetMapping("/{id}")
    public ResponseEntity<StudentResponseDTO> getStudentById(
            @PathVariable int id) {

        return ResponseEntity.ok(
                service.getStudentById(id)
        );
    }
}