package com.pranav.studentmanagementsystem.mapper;

import com.pranav.studentmanagementsystem.dto.StudentRequestDTO;
import com.pranav.studentmanagementsystem.dto.StudentResponseDTO;
import com.pranav.studentmanagementsystem.entity.Student;

public class StudentMapper {

    private StudentMapper() {
        // Prevent object creation
    }

    // =========================================================
    // DTO → ENTITY
    // =========================================================

    public static Student toEntity(StudentRequestDTO dto) {

        Student student = new Student();

        student.setName(dto.getName());
        student.setAge(dto.getAge());

        return student;
    }

    // =========================================================
    // ENTITY → RESPONSE DTO
    // =========================================================

    public static StudentResponseDTO toResponseDTO(Student student) {

        StudentResponseDTO dto = new StudentResponseDTO();

        dto.setId(student.getId());
        dto.setName(student.getName());
        dto.setAge(student.getAge());

        return dto;
    }
}