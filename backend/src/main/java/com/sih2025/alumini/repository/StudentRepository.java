package com.sih2025.alumini.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sih2025.alumini.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {}
