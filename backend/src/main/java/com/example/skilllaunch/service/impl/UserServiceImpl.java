package com.example.skilllaunch.service.impl;

import com.example.skilllaunch.dto.AuthDtos;
import com.example.skilllaunch.dto.UserDTO;
import com.example.skilllaunch.entity.User;
import com.example.skilllaunch.exception.EmailAlreadyExistsException;
import com.example.skilllaunch.repository.UserRepository;
import com.example.skilllaunch.security.JwtUtil;
import com.example.skilllaunch.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private static final Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public String signup(UserDTO userDTO) {
        logger.info("Attempting to sign up user: {}", userDTO.getEmail());
        if (userRepository.existsByEmail(userDTO.getEmail())) {
            logger.error("Signup failed. Email already exists: {}", userDTO.getEmail());
            throw new EmailAlreadyExistsException("Email already exists");
        }

        User user = new User();
        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        // Default role is STUDENT if not specified, or allow setting (careful with
        // ADMIN)
        // For simplicity, if role is null, default STUDENT
        if (userDTO.getRole() != null) {
            user.setRole(User.Role.valueOf(userDTO.getRole().toUpperCase()));
        } else {
            user.setRole(User.Role.STUDENT);
        }

        userRepository.save(user);
        logger.info("User signed up successfully: {}", userDTO.getEmail());
        return "User registered successfully";
    }

    @Override
    public AuthDtos.AuthResponse login(AuthDtos.AuthRequest authRequest) {
        logger.info("Login attempt for email: {}", authRequest.getEmail());
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword()));

            UserDetails userDetails = (UserDetails) authentication.getPrincipal(); // This cast is safe as per our
                                                                                   // config
            String role = userDetails.getAuthorities().stream().findFirst().get().getAuthority();
            String token = jwtUtil.generateToken(userDetails, role);

            User user = userRepository.findByEmail(authRequest.getEmail()).orElseThrow();

            logger.info("Login successful for user: {}", authRequest.getEmail());
            return new AuthDtos.AuthResponse(token, role, user.getName(), user.getEmail(), user.getId());
        } catch (Exception e) {
            logger.error("Login failed for user: {}", authRequest.getEmail());
            throw new RuntimeException("Invalid username or password");
        }
    }
}
