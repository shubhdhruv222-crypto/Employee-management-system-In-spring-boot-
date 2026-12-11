package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.Salary;

public interface SalaryRepository extends JpaRepository<Salary, Integer> {

}
