package com.maternalcare.services;

import com.maternalcare.entities.Mother;
import com.maternalcare.entities.User;
import com.maternalcare.entities.Child;
import com.maternalcare.repositories.MotherRepository;
import com.maternalcare.repositories.UserRepository;
import com.maternalcare.repositories.ChildRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MotherServicesImpl implements MotherServices {

    private final MotherRepository motherRepository;
    private final UserRepository userRepository;
    private final ChildRepository childRepository;

    public List<Mother> getAllMothers() {
        return motherRepository.findAll();
    }

    public Mother getMotherById(Integer id) {
        return motherRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mother not found with id: " + id));
    }

    public Mother getMotherByUserId(Integer userId) {
        return motherRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Mother not found for user id: " + userId));
    }

    public Mother getMotherByEmail(String email) {
        return motherRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Mother not found for email: " + email));
    }

    public List<Child> getMotherChildren(Integer motherId) {
        return childRepository.findByMotherId(motherId);
    }

    public Mother createMother(Mother mother) {
        return motherRepository.save(mother);
    }

    public Mother updateMother(Integer id, Mother motherDetails) {
        Mother mother = getMotherById(id);
        mother.setPregnancyStatus(motherDetails.getPregnancyStatus());
        mother.setBloodGroup(motherDetails.getBloodGroup());
        mother.setExpcDueDate(motherDetails.getExpcDueDate());
        mother.setHealthRecord(motherDetails.getHealthRecord());
        return motherRepository.save(mother);
    }

    public void deleteMother(Integer id) {
        motherRepository.deleteById(id);
    }
}