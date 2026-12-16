package com.pranav.studentmanagementsystem.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.pranav.studentmanagementsystem.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Search students by name
    List<Student> findByNameContainingIgnoreCase(String name);

    // Find the lowest available student ID
    @Query(value = """
        SELECT CASE
            WHEN NOT EXISTS (
                SELECT 1
                FROM students
                WHERE id = 1
            )
            THEN 1

            ELSE COALESCE(

                (
                    SELECT MIN(s.id + 1)
                    FROM students s
                    WHERE NOT EXISTS (
                        SELECT 1
                        FROM students x
                        WHERE x.id = s.id + 1
                    )
                ),

                (
                    SELECT COALESCE(MAX(id), 0) + 1
                    FROM students
                )

            )
        END
        """, nativeQuery = true)
    int findNextAvailableId();
}