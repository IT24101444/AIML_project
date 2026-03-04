package com.maternalcare.controllers;

import com.maternalcare.entities.Appointment;
import com.maternalcare.services.impl.AppointmentServicesImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(path = "/api/v1/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentServicesImpl appointmentService;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/{id}")
    public Appointment getAppointmentById(@PathVariable Integer id) {
        return appointmentService.getAppointmentById(id);
    }

    @GetMapping("/mother/{motherId}")
    public List<Appointment> getAppointmentsByMotherId(@PathVariable Integer motherId) {
        return appointmentService.getAppointmentsByMotherId(motherId);
    }

    @GetMapping("/mother/{motherId}/upcoming")
    public List<Appointment> getUpcomingAppointmentsByMotherId(@PathVariable Integer motherId) {
        return appointmentService.getUpcomingAppointmentsByMotherId(motherId);
    }

    @GetMapping("/doctor/{doctorId}/upcoming")
    public List<Appointment> getUpcomingAppointmentsByDoctorId(@PathVariable Integer doctorId) {
        return appointmentService.getUpcomingAppointmentsByDoctorId(doctorId);
    }

    @GetMapping("/mother/{motherId}/past")
    public List<Appointment> getPastAppointmentsByMotherId(@PathVariable Integer motherId) {
        return appointmentService.getPastAppointmentsByMotherId(motherId);
    }

    @PostMapping
    public Appointment createAppointment(@RequestBody Appointment appointment) {
        return appointmentService.createAppointment(appointment);
    }

    @PatchMapping("/{id}")
    public Appointment updateAppointment(@PathVariable Integer id, @RequestBody Appointment appointment) {
        return appointmentService.updateAppointment(id, appointment);
    }

    @DeleteMapping("/{id}")
    public Appointment deleteAppointment(@PathVariable Integer id) {
        return appointmentService.deleteAppointment(id);
    }
}