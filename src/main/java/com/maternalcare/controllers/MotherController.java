package com.maternalcare.controllers;

import com.maternalcare.entities.Mother;
import com.maternalcare.entities.Child;
import com.maternalcare.services.MotherServicesImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/api/v1/mothers")
@RequiredArgsConstructor
public class MotherController {

    private final MotherServicesImpl motherService;

    @GetMapping
    public List<Mother> getAllMothers() {
        return motherService.getAllMothers();
    }

    @GetMapping("/{id}")
    public Mother getMotherById(@PathVariable Integer id) {
        return motherService.getMotherById(id);
    }

    @GetMapping("/user/{userId}")
    public Mother getMotherByUserId(@PathVariable Integer userId) {
        return motherService.getMotherByUserId(userId);
    }

    @GetMapping("/email/{email}")
    public Mother getMotherByEmail(@PathVariable String email) {
        return motherService.getMotherByEmail(email);
    }

    @GetMapping("/{id}/children")
    public List<Child> getMotherChildren(@PathVariable Integer id) {
        return motherService.getMotherChildren(id);
    }

    @PostMapping
    public Mother createMother(@RequestBody Mother mother) {
        return motherService.createMother(mother);
    }

    @PutMapping("/{id}")
    public Mother updateMother(@PathVariable Integer id, @RequestBody Mother mother) {
        return motherService.updateMother(id, mother);
    }

    @DeleteMapping("/{id}")
    public void deleteMother(@PathVariable Integer id) {
        motherService.deleteMother(id);
    }
}