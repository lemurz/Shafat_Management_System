package com.sms.core.service;

import java.util.List;

import com.sms.core.dto.CreateStudentRequest;
import com.sms.core.dto.UpdatePaidStatusRequest;
import com.sms.core.models.PaidStatus;
import com.sms.core.models.Student;
import com.sms.core.repository.StudentRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents(){
        return studentRepository.findAll();
    }

    public Student getStudent(Long id){
        return studentRepository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found")
        );
    }

    public Student createStudent(CreateStudentRequest request){
        Student student = new Student();

        student.setName(request.name().trim());
        student.setPhoneNumber(request.phoneNumber().trim());
        student.setBkashNumber(request.bkashNumber().trim());
        student.setAddress(request.address().trim());
        student.setPaidStatus(request.paidStatus());
        student.setJoiningDate(request.joiningDate());

        return studentRepository.save(student);
    }

    @Transactional
    public Student updatePaidStatus(Long id, UpdatePaidStatusRequest request){
        Student student = getStudent(id);
        student.setPaidStatus(request.paidStatus());

        return studentRepository.save(student);
    }

    @Transactional
    public void deleteStudent(Long id){
        Student student = getStudent(id);
        studentRepository.delete(student);
    }
}
