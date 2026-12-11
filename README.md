# Employee Management System (Spring Boot)

A web-based Employee Management System built with Spring Boot. The project includes admin and employee pages for managing employee information and departments, tracking attendance, handling leave requests, viewing salary details, and submitting feedback.

## Features

- Employee and department management
- Attendance tracking
- Leave requests
- Salary information
- Employee feedback
- Admin and employee dashboards
- REST endpoints for employee, department, attendance, leave, salary, and feedback data

## Pages

- Home, login, about, contact, and FAQ
- Admin dashboard, employee management, and department management
- Admin attendance, leave, salary, reports, analytics, and logs pages
- Employee dashboard, profile, attendance, leave request, salary, insights, and feedback pages

## Built with

- Java 17
- Spring Boot
- Spring MVC and Spring Data JPA
- Thymeleaf
- MySQL
- HTML, CSS, and JavaScript
- Maven

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/shubhdhruv222-crypto/Employee-management-system-In-spring-boot-.git
   cd Employee-management-system-In-spring-boot-
   ```

2. Create a MySQL database named `ems`.

3. Update the MySQL URL, username, and password in `src/main/resources/application.properties` to match your local MySQL setup.

4. Run the application with the Maven wrapper:

   **Windows (PowerShell):**

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

   **macOS/Linux:**

   ```bash
   ./mvnw spring-boot:run
   ```

5. Open [http://localhost:8080](http://localhost:8080) in your browser.
