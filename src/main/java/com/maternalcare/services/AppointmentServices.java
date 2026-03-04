package com.maternalcare.services;
import com.maternalcare.entities.Appointment;

import java.util.List;

public interface AppointmentServices {


    public List<Appointment> getAllAppointments();
    public Appointment getAppointmentById(Integer id);
    public List<Appointment> getAppointmentsByMotherId(Integer motherId);
    public List<Appointment> getUpcomingAppointmentsByMotherId(Integer motherId);
    public List<Appointment> getUpcomingAppointmentsByDoctorId(Integer doctorId);
    public List<Appointment> getPastAppointmentsByMotherId(Integer motherId);
    public Appointment createAppointment(Appointment appointment);
    public Appointment updateAppointment(Integer id, Appointment appointmentDetails);
    public Appointment deleteAppointment(Integer id);


}
