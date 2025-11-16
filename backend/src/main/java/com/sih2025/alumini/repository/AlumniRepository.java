package com.sih2025.alumini.repository;

import com.sih2025.alumini.model.Alumni;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlumniRepository extends JpaRepository<Alumni, Long> {}
