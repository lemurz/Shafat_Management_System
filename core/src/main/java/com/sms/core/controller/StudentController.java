package com.sms.core.controller;

import java.net.URI;
import java.util.List;

import com.sms.core.dto.CreateStudentRequest;
import com.sms.core.dto.UpdatePaidStatusRequest;
import com.sms.core.models.Student;
import com.sms.core.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/v1/students")
public class StudentController {
    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public List<Student> getAllStudents(){
        return studentService.getAllStudents();
    }

    @GetMapping("/{id}")
    public Student getStudent(@PathVariable Long id){
        return studentService.getStudent(id);
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@Valid @RequestBody CreateStudentRequest request){
        Student student = studentService.createStudent(request);

        return ResponseEntity.created(URI.create("/api/v1/students/" + student.getId())).body(student);
    }

    @PatchMapping("{id}/paid_status")
    public Student updateStudentPaidStatus(@PathVariable Long id, @Valid @RequestBody UpdatePaidStatusRequest request){
        return studentService.updatePaidStatus(id, request);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id){
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

}
