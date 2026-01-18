package com.example.skilllaunch.repository;

import com.example.skilllaunch.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}
