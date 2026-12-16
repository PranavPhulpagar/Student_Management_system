package com.pranav.studentmanagementsystem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pranav.studentmanagementsystem.dto.StudentRequestDTO;
import com.pranav.studentmanagementsystem.dto.StudentResponseDTO;
import com.pranav.studentmanagementsystem.entity.Student;
import com.pranav.studentmanagementsystem.mapper.StudentMapper;
import com.pranav.studentmanagementsystem.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    // =========================================================
    // ADD STUDENT
    // =========================================================

    public StudentResponseDTO addStudent(StudentRequestDTO request) {

        // Find the lowest available ID
        int nextId = repository.findNextAvailableId();

        // Convert DTO to Entity
        Student student = StudentMapper.toEntity(request);

        // Assign generated ID
        student.setId(nextId);

        // Save student
        Student savedStudent = repository.save(student);

        // Convert Entity to Response DTO
        return StudentMapper.toResponseDTO(savedStudent);
    }

    // =========================================================
    // GET ALL STUDENTS
    // =========================================================

    public List<StudentResponseDTO> getAllStudents() {

        return repository.findAll()
                .stream()
                .map(StudentMapper::toResponseDTO)
                .toList();
    }

    // =========================================================
    // SEARCH STUDENTS
    // =========================================================

    public List<StudentResponseDTO> searchStudents(String name) {

        return repository
                .findByNameContainingIgnoreCase(name)
                .stream()
                .map(StudentMapper::toResponseDTO)
                .toList();
    }

    // =========================================================
    // GET STUDENT BY ID
    // =========================================================

    public StudentResponseDTO getStudentById(int id) {

        Student student = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student not found with ID: " + id
                        )
                );

        return StudentMapper.toResponseDTO(student);
    }

    // =========================================================
    // UPDATE STUDENT
    // =========================================================

    public StudentResponseDTO updateStudent(
            int id,
            StudentRequestDTO request) {

        Student student = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student not found with ID: " + id
                        )
                );

        // Do not change the ID during update
        student.setName(request.getName());
        student.setAge(request.getAge());

        Student updatedStudent = repository.save(student);

        return StudentMapper.toResponseDTO(updatedStudent);
    }

    // =========================================================
    // DELETE STUDENT
    // =========================================================

    public void deleteStudent(int id) {

        if (!repository.existsById(id)) {

            throw new RuntimeException(
                    "Student not found with ID: " + id
            );
        }

        repository.deleteById(id);
    }
}