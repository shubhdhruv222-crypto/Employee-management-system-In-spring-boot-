package com.example.demo.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Attendance;
import com.example.demo.repository.AttendanceRepository;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin("*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository repo;

    // Punch In
    @PostMapping("/in/{empId}")
    public String punchIn(@PathVariable String empId){

        String today = LocalDate.now().toString();

        Attendance existing = repo.findByEmpIdAndDate(empId, today);

        if(existing != null){
            return "ALREADY_MARKED";
        }

        Attendance att = new Attendance();
        att.setEmpId(empId);
        att.setDate(today);
        att.setStatus("Present");

        repo.save(att);
        return "PUNCHED_IN";
    }

    // Punch Out
    @PostMapping("/out/{empId}")
    public String punchOut(@PathVariable String empId){
        return "PUNCHED_OUT";
    }

    // Get Attendance
    @GetMapping("/employee/{empId}")
    public List<Attendance> getByEmp(@PathVariable String empId){
        return repo.findByEmpId(empId);
    }
}
