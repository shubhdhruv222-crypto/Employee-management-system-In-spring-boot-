package com.example.demo.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Department;
import com.example.demo.entity.Employee;
import com.example.demo.repository.DepartmentRepository;
import com.example.demo.repository.EmployeeRepository;

@RestController
@RequestMapping("/api/department")
@CrossOrigin("*")
public class DepartmentController {

    @Autowired
    private DepartmentRepository deptRepo;

    @Autowired
    private EmployeeRepository empRepo;

    // For department head dropdown
    @GetMapping("/employees")
    public List<Employee> getEmployees(){
        return empRepo.findAll();
    }

    @PostMapping("/save")
    public Department save(@RequestBody Department dept){
        return deptRepo.save(dept);
    }

    @GetMapping("/all")
    public List<Department> getAll(){
        return deptRepo.findAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id){
        deptRepo.deleteById(id);
    }
}
