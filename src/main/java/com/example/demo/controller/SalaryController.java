package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Employee;
import com.example.demo.entity.Salary;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.SalaryRepository;

@RestController
@RequestMapping("/api/salary")
@CrossOrigin("*")
public class SalaryController {

    @Autowired
    private SalaryRepository salaryRepo;

    @Autowired
    private EmployeeRepository empRepo;

    @GetMapping("/employees")
    public List<Employee> getEmployees(){
        return empRepo.findAll();
    }

    @PostMapping("/save")
    public Salary save(@RequestBody Salary salary){
        return salaryRepo.save(salary);
    }

    @GetMapping("/all")
    public List<Salary> getAll(){
        return salaryRepo.findAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id){
        salaryRepo.deleteById(id);
    }
}
