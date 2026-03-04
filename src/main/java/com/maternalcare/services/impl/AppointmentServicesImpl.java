package com.maternalcare.services.impl;

import com.maternalcare.entities.Appointment;
import com.maternalcare.repositories.AppointmentRepository;
import com.maternalcare.services.AppointmentServices;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentServicesImpl implements AppointmentServices {

    private final AppointmentRepository appointmentRepository;

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment getAppointmentById(Integer id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
    }

    public List<Appointment> getAppointmentsByMotherId(Integer motherId) {
        return appointmentRepository.findByMotherId(motherId);
    }

    public List<Appointment> getUpcomingAppointmentsByMotherId(Integer motherId) {
        return appointmentRepository.findUpcomingByMotherId(motherId, LocalDateTime.now());
    }

    public List<Appointment> getUpcomingAppointmentsByDoctorId(Integer doctorId) {
        return appointmentRepository.findUpcomingByDoctorId(doctorId, LocalDateTime.now());
    }

    public List<Appointment> getPastAppointmentsByMotherId(Integer motherId) {
        return appointmentRepository.findPastByMotherId(motherId, LocalDateTime.now());
    }

    public Appointment createAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointment(Integer id, Appointment appointmentDetails) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus(appointmentDetails.getStatus());
        appointment.setScheduleDate(appointmentDetails.getScheduleDate());
        appointment.setPurpose(appointmentDetails.getPurpose());
        appointment.setDoctor(appointmentDetails.getDoctor());
        return appointmentRepository.save(appointment);
    }

    public Appointment deleteAppointment(Integer id) {
        Appointment appointment = getAppointmentById(id);
        appointmentRepository.deleteById(id);
        return appointment;
    }
}