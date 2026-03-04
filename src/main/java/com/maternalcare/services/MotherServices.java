package com.maternalcare.services;

import com.maternalcare.entities.Child;
import com.maternalcare.entities.Mother;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface MotherServices  {

    public List<Mother> getAllMothers();
    public Mother getMotherById(Integer id);
    public Mother getMotherByUserId(Integer userId);
    public Mother getMotherByEmail(String email);
    public List<Child> getMotherChildren(Integer motherId);
    public Mother createMother(Mother mother);
    public Mother updateMother(Integer id, Mother motherDetails);
    public void deleteMother(Integer id);
}
