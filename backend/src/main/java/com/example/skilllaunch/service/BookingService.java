package com.example.skilllaunch.service;

import com.example.skilllaunch.dto.BookingDTO;
import java.util.List;

public interface BookingService {
    BookingDTO createBooking(BookingDTO bookingDTO);

    List<BookingDTO> getUserBookings(Long userId);
}
