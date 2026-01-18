package com.example.skilllaunch.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class WorkshopDTO {
    private Long id;
    private String title;
    private String description;
    private LocalDateTime date;
    private Double price;
    private String imageUrl;
}
