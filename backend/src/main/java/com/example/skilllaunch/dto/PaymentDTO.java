package com.example.skilllaunch.dto;

import lombok.Data;

@Data
public class PaymentDTO {
    private Long id;
    private String stripeTransactionId;
    private Double amount;
    private String paymentStatus;
    private Long bookingId;
}
