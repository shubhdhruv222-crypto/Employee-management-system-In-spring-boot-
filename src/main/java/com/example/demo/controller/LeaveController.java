package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.LeaveRequest;
import com.example.demo.repository.LeaveRepository;

@RestController
@RequestMapping("/api/leave")
@CrossOrigin("*")
public class LeaveController {

    @Autowired
    private LeaveRepository repo;

    // SAVE LEAVE
    @PostMapping("/save")
    public LeaveRequest save(@RequestBody LeaveRequest leave) {
        return repo.save(leave);
    }

    // GET LEAVE BY EMPLOYEE
    @GetMapping("/employee/{empId}")
    public List<LeaveRequest> getByEmployee(@PathVariable String empId) {
        return repo.findByEmpId(empId);
    }
}
