package com.sih2025.alumini.service;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.sih2025.alumini.dto.SignupRequest;
import com.sih2025.alumini.model.Alumni;
import com.sih2025.alumini.model.Faculty;
import com.sih2025.alumini.model.Role;
import com.sih2025.alumini.model.Student;
import com.sih2025.alumini.model.User;
import com.sih2025.alumini.repository.AlumniRepository;
import com.sih2025.alumini.repository.FacultyRepository;
import com.sih2025.alumini.repository.StudentRepository;
import com.sih2025.alumini.repository.UserRepository;

@Service
public class SignupService {

    private final UserRepository userRepo;
    private final AlumniRepository alumniRepo;
    private final StudentRepository studentRepo;
    private final FacultyRepository facultyRepo;

    public SignupService(UserRepository userRepo, AlumniRepository alumniRepo,
                         StudentRepository studentRepo, FacultyRepository facultyRepo) {
        this.userRepo = userRepo;
        this.alumniRepo = alumniRepo;
        this.studentRepo = studentRepo;
        this.facultyRepo = facultyRepo;
    }

    @Transactional
    public void register(SignupRequest req) {
        // Save base user
        User user = new User();
        user.setFirstName(req.firstName);
        user.setLastName(req.lastName);
        user.setEmail(req.email);
        user.setPasswordHash(req.password);
        user.setPhoneNumber(req.phone);
        user.setRole(Role.valueOf(req.role));
        userRepo.save(user);

        // Save role-specific
        switch (user.getRole()) {
            case ALUMNI -> {
                Alumni alumni = new Alumni(user, req.jobTitle, req.companyName, req.experience);
                alumniRepo.save(alumni);
            }
            case STUDENT -> {
                Student student = new Student(user, req.rollNumber, req.course, req.yearOfStudy);
                studentRepo.save(student);
            }
            case FACULTY -> {
                Faculty faculty = new Faculty(user, req.department, req.designation);
                facultyRepo.save(faculty);
            }
            default -> { }
        }
    }
}
