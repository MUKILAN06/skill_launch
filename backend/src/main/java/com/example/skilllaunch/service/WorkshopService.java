package com.example.skilllaunch.service;

import com.example.skilllaunch.dto.WorkshopDTO;
import java.util.List;

public interface WorkshopService {
    WorkshopDTO createWorkshop(WorkshopDTO workshopDTO);

    List<WorkshopDTO> getAllWorkshops();

    org.springframework.data.domain.Page<WorkshopDTO> getAllWorkshops(int page, int size);

    WorkshopDTO getWorkshopById(Long id);

    void deleteWorkshop(Long id);
}
