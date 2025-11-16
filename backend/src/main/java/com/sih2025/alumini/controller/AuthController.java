package com.sih2025.alumini.controller;

import com.sih2025.alumini.dto.SignupRequest;
import com.sih2025.alumini.service.SignupService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final SignupService signupService;

    public AuthController(SignupService signupService) {
        this.signupService = signupService;
    }

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest req) {
        signupService.register(req);
        return "Signup successful!";
    }
}
