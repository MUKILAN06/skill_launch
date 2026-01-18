package com.example.skilllaunch.controller;

import com.example.skilllaunch.dto.PaymentDTO;
import com.example.skilllaunch.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping
    public ResponseEntity<PaymentDTO> processPayment(@RequestBody PaymentDTO paymentDTO) {
        return ResponseEntity.ok(paymentService.processPayment(paymentDTO));
    }

    @PostMapping("/create-intent")
    public ResponseEntity<?> createPaymentIntent(@RequestBody com.example.skilllaunch.dto.PaymentDTO request) {
        // Simple implementation to return client secret
        try {
            com.stripe.model.PaymentIntent intent = com.stripe.model.PaymentIntent.create(
                    com.stripe.param.PaymentIntentCreateParams.builder()
                            .setCurrency("usd")
                            .setAmount((long) (request.getAmount() * 100))
                            .setAutomaticPaymentMethods(
                                    com.stripe.param.PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                            .setEnabled(true).build())
                            .build());
            return ResponseEntity.ok(java.util.Collections.singletonMap("clientSecret", intent.getClientSecret()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
