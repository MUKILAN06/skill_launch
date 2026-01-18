package com.example.skilllaunch.service.impl;

import com.example.skilllaunch.dto.BookingDTO;
import com.example.skilllaunch.dto.WorkshopDTO;
import com.example.skilllaunch.entity.Booking;
import com.example.skilllaunch.entity.User;
import com.example.skilllaunch.entity.Workshop;
import com.example.skilllaunch.exception.ResourceNotFoundException;
import com.example.skilllaunch.repository.BookingRepository;
import com.example.skilllaunch.repository.UserRepository;
import com.example.skilllaunch.repository.WorkshopRepository;
import com.example.skilllaunch.service.BookingService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    private static final Logger logger = LoggerFactory.getLogger(BookingServiceImpl.class);

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WorkshopRepository workshopRepository;

    @Override
    public BookingDTO createBooking(BookingDTO bookingDTO) {
        logger.info("Initiating booking for workshop ID: {}", bookingDTO.getWorkshopId());

        User user = userRepository.findById(bookingDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Workshop workshop = workshopRepository.findById(bookingDTO.getWorkshopId())
                .orElseThrow(() -> new ResourceNotFoundException("Workshop not found"));

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setWorkshop(workshop);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus(Booking.Status.CONFIRMED); // Assuming confirmed upon creation for now, or PENDING until
                                                     // payment

        Booking saved = bookingRepository.save(booking);

        logger.info("Booking confirmed for user: {} and workshop: {}", user.getEmail(), workshop.getTitle());

        bookingDTO.setId(saved.getId());
        bookingDTO.setStatus(saved.getStatus().name());
        bookingDTO.setBookingDate(saved.getBookingDate());
        return bookingDTO;
    }

    @Override
    public List<BookingDTO> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId).stream().map(booking -> {
            BookingDTO dto = new BookingDTO();
            dto.setId(booking.getId());
            dto.setBookingDate(booking.getBookingDate());
            dto.setStatus(booking.getStatus().name());
            dto.setWorkshopId(booking.getWorkshop().getId());
            // Map basic workshop details
            WorkshopDTO workshopDTO = new WorkshopDTO();
            workshopDTO.setId(booking.getWorkshop().getId());
            workshopDTO.setTitle(booking.getWorkshop().getTitle());
            workshopDTO.setPrice(booking.getWorkshop().getPrice());
            dto.setWorkshop(workshopDTO);
            return dto;
        }).collect(Collectors.toList());
    }
}
