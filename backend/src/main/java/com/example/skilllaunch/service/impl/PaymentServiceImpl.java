package com.example.skilllaunch.service.impl;

import com.example.skilllaunch.dto.PaymentDTO;
import com.example.skilllaunch.entity.Booking;
import com.example.skilllaunch.entity.Payment;
import com.example.skilllaunch.exception.ResourceNotFoundException;
import com.example.skilllaunch.repository.BookingRepository;
import com.example.skilllaunch.repository.PaymentRepository;
import com.example.skilllaunch.service.PaymentService;
import com.stripe.Stripe;
import com.stripe.model.PaymentIntent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;

@Service
public class PaymentServiceImpl implements PaymentService {

    private static final Logger logger = LoggerFactory.getLogger(PaymentServiceImpl.class);

    @Value("${stripe.secret.key}")
    private String stripeApiKey;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeApiKey;
    }

    @Override
    public PaymentDTO processPayment(PaymentDTO paymentDTO) {
        logger.info("Processing payment for booking ID: {}", paymentDTO.getBookingId());

        Booking booking = bookingRepository.findById(paymentDTO.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        // Here we would typically create a PaymentIntent or confirm it.
        // For requirement "Payment success -> Create Payment entity", we assume
        // frontend sends the tx ID or we mock it here.
        // Simplest flow: we record the successful payment.

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(paymentDTO.getAmount());
        payment.setStripeTransactionId(paymentDTO.getStripeTransactionId()); // Passed from frontend
        payment.setPaymentStatus("SUCCESS");

        paymentRepository.save(payment);
        logger.info("Payment saved: {}", payment.getId());

        paymentDTO.setId(payment.getId());
        paymentDTO.setPaymentStatus("SUCCESS");
        return paymentDTO;
    }
}
