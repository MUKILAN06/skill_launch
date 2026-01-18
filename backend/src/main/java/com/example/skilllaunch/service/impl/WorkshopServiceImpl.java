package com.example.skilllaunch.service.impl;

import com.example.skilllaunch.dto.WorkshopDTO;
import com.example.skilllaunch.entity.Workshop;
import com.example.skilllaunch.exception.ResourceNotFoundException;
import com.example.skilllaunch.repository.WorkshopRepository;
import com.example.skilllaunch.service.WorkshopService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WorkshopServiceImpl implements WorkshopService {

    @Autowired
    private WorkshopRepository workshopRepository;

    @Override
    public WorkshopDTO createWorkshop(WorkshopDTO workshopDTO) {
        Workshop workshop = new Workshop();
        workshop.setTitle(workshopDTO.getTitle());
        workshop.setDescription(workshopDTO.getDescription());
        workshop.setDate(workshopDTO.getDate());
        workshop.setPrice(workshopDTO.getPrice());
        workshop.setImageUrl(workshopDTO.getImageUrl());

        Workshop saved = workshopRepository.save(workshop);
        workshopDTO.setId(saved.getId());
        return workshopDTO;
    }

    @Override
    public List<WorkshopDTO> getAllWorkshops() {
        return workshopRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public org.springframework.data.domain.Page<WorkshopDTO> getAllWorkshops(int page, int size) {
        org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(page, size);
        return workshopRepository.findAll(pageable).map(this::mapToDTO);
    }

    @Override
    public WorkshopDTO getWorkshopById(Long id) {
        Workshop workshop = workshopRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workshop not found with id: " + id));
        return mapToDTO(workshop);
    }

    @Override
    public void deleteWorkshop(Long id) {
        if (!workshopRepository.existsById(id)) {
            throw new ResourceNotFoundException("Workshop not found with id: " + id);
        }
        workshopRepository.deleteById(id);
    }

    private WorkshopDTO mapToDTO(Workshop workshop) {
        WorkshopDTO dto = new WorkshopDTO();
        dto.setId(workshop.getId());
        dto.setTitle(workshop.getTitle());
        dto.setDescription(workshop.getDescription());
        dto.setDate(workshop.getDate());
        dto.setPrice(workshop.getPrice());
        dto.setImageUrl(workshop.getImageUrl());
        return dto;
    }
}
