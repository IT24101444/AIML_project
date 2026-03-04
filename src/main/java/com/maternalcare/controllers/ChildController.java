package com.maternalcare.controllers;

import com.maternalcare.entities.Child;
import com.maternalcare.repositories.ChildRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/api/v1/children")
@RequiredArgsConstructor
public class ChildController {

    private final ChildRepository childRepository;

    @GetMapping
    public List<Child> getAllChildren() {
        return childRepository.findAll();
    }

    @GetMapping("/{id}")
    public Child getChildById(@PathVariable Integer id) {
        return childRepository.findById(id).orElseThrow(() -> new RuntimeException("Child not found"));
    }
}
