package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Feedback;
import com.example.demo.repository.FeedbackRepository;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin("*")
public class FeedbackController {

    @Autowired
    private FeedbackRepository repo;

    @PostMapping("/save")
    public Feedback save(@RequestBody Feedback fb) {
        return repo.save(fb);
    }

    @GetMapping("/all")
    public List<Feedback> getAll() {
        return repo.findAll();
    }
}
