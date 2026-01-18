package com.example.skilllaunch.service;

import com.example.skilllaunch.dto.UserDTO;

import com.example.skilllaunch.dto.AuthDtos;

public interface UserService {
    String signup(UserDTO userDTO);

    AuthDtos.AuthResponse login(AuthDtos.AuthRequest authRequest);
}
