package com.example.demo;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WelcomeController {

    // ---------------- PUBLIC PAGES ----------------

    @GetMapping("/")
    public String index() {
        return "index";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/about")
    public String about() {
        return "about";
    }

    @GetMapping("/contact")
    public String contact() {
        return "contact";
    }

    @GetMapping("/faq")
    public String faq() {
        return "faq";
    }


    // ---------------- ADMIN PANEL ----------------

    @GetMapping("/admin/dashboard")
    public String adminDashboard() {
        return "Admin Panel/Dashboard";
    }

    @GetMapping("/admin/add-employee")
    public String addEmployee() {
        return "Admin Panel/Add_employee";
    }

    @GetMapping("/admin/employees")
    public String employees() {
        return "Admin Panel/Employees";
    }

    @GetMapping("/admin/departments")
    public String departments() {
        return "Admin Panel/D_management";
    }

    @GetMapping("/admin/salary")
    public String salary() {
        return "Admin Panel/Salary";
    }

    @GetMapping("/admin/reports")
    public String reports() {
        return "Admin Panel/Reports";
    }

    @GetMapping("/admin/analytics")
    public String analytics() {
        return "Admin Panel/Analytcs";
    }

    @GetMapping("/admin/leave")
    public String leave() {
        return "Admin Panel/Leave";
    }

    @GetMapping("/admin/logs")
    public String logs() {
        return "Admin Panel/Logs";
    }


    // ---------------- USER PANEL ----------------

    @GetMapping("/employee/dashboard")
    public String employeeDashboard() {
        return "User Panel/Employee_dashboard";
    }

    @GetMapping("/employee/profile")
    public String employeeProfile() {
        return "User Panel/Employ_Profile";
    }

    @GetMapping("/employee/attendance")
    public String attendance() {
        return "User Panel/attendance";
    }

    @GetMapping("/employee/salary")
    public String employeeSalary() {
        return "User Panel/Employee_Salary";
    }

    @GetMapping("/employee/leave")
    public String employeeLeave() {
        return "User Panel/Leave_Request_Employee";
    }

    @GetMapping("/employee/feedback")
    public String employeeFeedback() {
        return "User Panel/Employy_Feedback";
    }

    @GetMapping("/employee/insights")
    public String employeeInsights() {
        return "User Panel/employee_insights";
    }


    // ---------------- LOGOUT ----------------

    @GetMapping("/logout")
    public String logout() {
        return "redirect:/";
    }

}
