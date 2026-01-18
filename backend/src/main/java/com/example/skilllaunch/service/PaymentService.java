package com.example.skilllaunch.service;

import com.example.skilllaunch.dto.PaymentDTO;

public interface PaymentService {
    PaymentDTO processPayment(PaymentDTO paymentDTO);
}
