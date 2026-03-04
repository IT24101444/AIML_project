package com.maternalcare.controllers;

import com.maternalcare.dto.MidwifeRegistrationDto;
import com.maternalcare.entities.HealthCareWorker;
import com.maternalcare.entities.MidWife;
import com.maternalcare.entities.User;
import com.maternalcare.repositories.HealthCareWorkerRepository;
import com.maternalcare.repositories.MidWifeRepository;
import com.maternalcare.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/api/v1/midwives")
@RequiredArgsConstructor
public class MidwifeController {

    private final UserRepository userRepository;
    private final HealthCareWorkerRepository hcwRepository;
    private final MidWifeRepository midWifeRepository;

    @GetMapping
    public List<MidWife> getAllMidwives() {
        return midWifeRepository.findAll();
    }

    @PostMapping("/register")
    public ResponseEntity<?> createMidwife(@RequestBody MidwifeRegistrationDto dto) {
        try {
            User user = new User();
            user.setName(dto.getFirstName() + " " + dto.getLastName());
            user.setEmail(dto.getEmail());
            user.setPhoneNumber(dto.getContactNumber());
            user.setNic(dto.getId());
            user.setDob(dto.getDob());
            user.setAddress(dto.getAddress());
            user.setPassword(dto.getPassword());
            userRepository.save(user);

            HealthCareWorker hcw = new HealthCareWorker();
            hcw.setUser(user);
            hcw.setWorkplace(dto.getMohArea()); // Or some default hospital
            hcwRepository.save(hcw);

            MidWife midWife = new MidWife();
            midWife.setHealthCareWorker(hcw);
            midWife.setAssignedArea(dto.getMohArea());
            midWife.setLicenseNo(dto.getLicenseNumber());
            midWife.setGnDivision(dto.getGnDivision());
            midWifeRepository.save(midWife);

            return ResponseEntity.ok("Midwife successfully registered!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error registering: " + e.getMessage());
        }
    }
}
