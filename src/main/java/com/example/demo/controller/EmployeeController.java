package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Employee;
import com.example.demo.repository.EmployeeRepository;

@RestController
@RequestMapping("/api/employee")
@CrossOrigin("*")
public class EmployeeController {

    @Autowired
    private EmployeeRepository repo;

    // SAVE EMPLOYEE
    @PostMapping("/save")
    public Employee save(@RequestBody Employee emp) {
        return repo.save(emp);
    }

    // GET ALL
    @GetMapping("/all")
    public List<Employee> getAll() {
        return repo.findAll();
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        repo.deleteById(id);
    }
}
