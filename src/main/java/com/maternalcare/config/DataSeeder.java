package com.maternalcare.config;

import com.maternalcare.entities.*;
import com.maternalcare.repositories.*;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataSeeder {

    private final UserRepository userRepository;
    private final MotherRepository motherRepository;
    private final DoctorRepository doctorRepository;
    private final HealthCareWorkerRepository hcwRepository;
    private final AppointmentRepository appointmentRepository;
    private final ChildRepository childRepository;
    private final ChildRecordRepository childRecordRepository;

    @PostConstruct
    @Transactional
    public void seedData() {
        if (userRepository.count() == 0) {
            User u1 = new User();
            u1.setName("Jane Sarah Silva");
            u1.setEmail("jane@example.com");
            u1.setPhoneNumber("0711234567");
            userRepository.save(u1);

            Mother m1 = new Mother();
            m1.setUser(u1);
            m1.setBloodGroup("O+");
            m1.setPregnancyStatus("Active");
            m1.setExpcDueDate(LocalDate.of(2025, 10, 15));
            motherRepository.save(m1);

            User uDc = new User();
            uDc.setName("Dr. Smith");
            uDc.setEmail("drsmith@example.com");
            uDc.setPhoneNumber("0719998888");
            userRepository.save(uDc);

            HealthCareWorker hw1 = new HealthCareWorker();
            hw1.setUser(uDc);
            hw1.setWorkplace("Colombo General");
            hcwRepository.save(hw1);

            Doctor d1 = new Doctor();
            d1.setHealthCareWorker(hw1);
            d1.setLicenseNo(12345);
            d1.setSpecialization("Gynecologist");
            doctorRepository.save(d1);
            
            Appointment a1 = new Appointment();
            a1.setMother(m1);
            a1.setDoctor(d1);
            a1.setStatus("Upcoming");
            a1.setPurpose("Checkup");
            a1.setScheduleDate(LocalDateTime.now().plusDays(2));
            appointmentRepository.save(a1);
        }

        if (childRepository.count() == 0) {
            Mother m1 = motherRepository.findAll().stream().findFirst().orElse(null);
            
            if (m1 != null) {
                ChildRecord cr1 = new ChildRecord();
                cr1.setName("Sarah Connor JR");
                cr1.setGender("Female");
                cr1.setDob(LocalDate.of(2022, 5, 10));
                childRecordRepository.save(cr1);

                Child c1 = new Child();
                c1.setMother(m1);
                c1.setChildRecord(cr1);
                childRepository.save(c1);
            }
        }
    }
}
