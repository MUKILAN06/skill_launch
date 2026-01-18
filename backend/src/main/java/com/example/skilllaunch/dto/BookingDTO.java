package com.example.skilllaunch.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class BookingDTO {
    private Long id;
    private Long userId;
    private Long workshopId;
    private LocalDateTime bookingDate;
    private String status;
    private WorkshopDTO workshop;
}
