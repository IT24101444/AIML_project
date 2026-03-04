package com.maternalcare.controllers;

import com.maternalcare.entities.Child;
import com.maternalcare.entities.ChildFeedingLog;
import com.maternalcare.repositories.ChildFeedingLogRepository;
import com.maternalcare.repositories.ChildRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/api/v1/feeding-logs")
@RequiredArgsConstructor
public class ChildFeedingLogController {

    private final ChildFeedingLogRepository feedingLogRepository;
    private final ChildRepository childRepository;

    @GetMapping("/child/{childId}")
    public List<ChildFeedingLog> getLogsByChildId(@PathVariable Integer childId) {
        return feedingLogRepository.findByChildId(childId);
    }

    @PostMapping("/child/{childId}")
    public ResponseEntity<?> createLog(@PathVariable Integer childId, @RequestBody ChildFeedingLog log) {
        try {
            Child child = childRepository.findById(childId)
                    .orElseThrow(() -> new RuntimeException("Child not found"));
            log.setChild(child);
            feedingLogRepository.save(log);
            return ResponseEntity.ok("Feeding log registered successfully!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error saving log: " + e.getMessage());
        }
    }

    @DeleteMapping("/{logId}")
    public ResponseEntity<?> deleteLog(@PathVariable Integer logId) {
        try {
            feedingLogRepository.deleteById(logId);
            return ResponseEntity.ok("Log deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error deleting log: " + e.getMessage());
        }
    }
}
