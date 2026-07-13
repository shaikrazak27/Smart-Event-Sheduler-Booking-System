# 🎓 Smart Campus Event Scheduler & Venue Booking System

A full-stack web application that enables educational institutions to efficiently schedule campus events and manage venue bookings. The system is built with **React.js**, **Spring Boot**, and **MongoDB**, featuring **JWT Authentication**, **Role-Based Access Control (RBAC)**, and an intelligent **double-booking prevention engine**.

---

## 📌 Overview

The **Smart Campus Event Scheduler & Venue Booking System** streamlines the process of organizing campus events while preventing scheduling conflicts. Organizers can create and manage events, book venues, and monitor reservations, while attendees can browse and register for available events.

The application follows a clean **client-server architecture** with a dedicated React frontend and a Spring Boot REST API backend connected to MongoDB.

---

## ✨ Key Features

### 🔐 Authentication & Authorization

* JWT-based authentication
* Secure login and registration
* Password encryption using BCrypt
* Stateless authentication
* Role-Based Access Control (RBAC)

### 👥 User Roles

**Organizer**

* Create and manage events
* Book campus venues
* Update and cancel bookings
* View booking schedules

**Attendee**

* Browse upcoming events
* Register for events
* View event details
* Track registered events

### 🏢 Venue Management

* Maintain multiple campus venues
* Store venue capacity
* Manage venue amenities
* View venue availability

### 📅 Booking Management

* Create event bookings
* Update bookings
* Cancel bookings
* View booking history
* Conflict-free scheduling

### ⚠ Intelligent Booking Conflict Detection

* Prevent overlapping bookings
* Validate venue availability before saving
* Return HTTP **409 Conflict** when scheduling overlaps occur
* Global exception handling using `@ControllerAdvice`

---

## 🛠 Technology Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Java 17
* Spring Boot
* Spring Web
* Spring Security
* Spring Data MongoDB
* Spring Validation
* Lombok
* JWT (io.jsonwebtoken)

### Database

* MongoDB

### Build Tools

* Maven
* npm

### Development Tools

* Git
* GitHub
* VS Code
* IntelliJ IDEA
* Postman
* MongoDB Compass

---

## 📂 Project Structure

```text
Smart-Campus-Event-Scheduler/
│
├── backend/
│   ├── src/main/java/com/campus/scheduler/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── security/
│   │   ├── exception/
│   │   ├── config/
│   │   └── CampusSchedulerApplication.java
│   │
│   └── src/main/resources/
│       └── application.properties
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Features Implemented

* JWT Authentication
* Spring Security
* Role-Based Access Control (RBAC)
* MongoDB Integration
* RESTful APIs
* Venue Management
* Event Management
* Booking Management
* Double Booking Prevention
* Global Exception Handling
* Password Encryption
* CORS Configuration
* Responsive User Interface
* Axios API Integration
* React Context Authentication
* Protected Routes

---

## ⚙ Prerequisites

Before running the application, install:

* Java JDK 17+
* Node.js & npm
* Maven
* MongoDB
* Git

---

## 🗄 Database Configuration

Start MongoDB locally.

Update the backend configuration in:

```text
backend/src/main/resources/application.properties
```

Example configuration:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/campus_scheduler

spring.data.mongodb.database=campus_scheduler

server.port=8080
```

---

## ▶ Running the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend URL

```text
http://localhost:8080
```

---

## ▶ Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL

```text
http://localhost:5173
```

---

## 🔌 REST API Modules

### Authentication

* Register User
* Login User
* JWT Token Generation

### Users

* User Profile
* User Role Management

### Venues

* Create Venue
* Update Venue
* Delete Venue
* View All Venues

### Events

* Create Event
* Update Event
* Delete Event
* View Events

### Bookings

* Create Booking
* Update Booking
* Cancel Booking
* View Bookings
* Venue Conflict Detection

---

## 🔒 Security Features

* JWT Authentication
* Spring Security Filter Chain
* BCrypt Password Encryption
* Protected REST APIs
* Role-Based Authorization
* Method-Level Security
* Secure API Access
* Global CORS Configuration

---

## ⚠ Booking Conflict Prevention

Before saving a booking, the application validates whether the selected venue is already reserved during the requested time slot.

Conflict Detection Logic:

```text
(newStartTime < existingEndTime)
AND
(newEndTime > existingStartTime)
```

If a conflict is found:

* Booking is rejected
* HTTP 409 Conflict is returned
* A user-friendly validation message is displayed on the frontend

---

## 📷 Application Screenshots

Add application screenshots after deployment.

```text
screenshots/
│
├── login.png
├── organizer-dashboard.png
├── attendee-dashboard.png
├── venue-management.png
├── booking-page.png
└── event-list.png
```

---

## 📚 Learning Outcomes

This project demonstrates expertise in:

* Full Stack Java Development
* Spring Boot Development
* Spring Security
* JWT Authentication
* Role-Based Access Control
* MongoDB
* Spring Data MongoDB
* REST API Development
* Exception Handling
* React.js Development
* Tailwind CSS
* React Context API
* Axios Integration
* Responsive Web Design
* MVC Architecture
* Client-Server Architecture
* Secure Authentication
* Repository Pattern
* Service Layer Architecture

---

## 🔮 Future Enhancements

* Email Notifications
* QR Code Event Check-in
* Calendar Integration
* Event Analytics Dashboard
* File Upload Support
* Attendance Tracking
* Admin Dashboard
* Real-Time Notifications
* Docker Deployment
* Cloud Deployment (AWS, Azure, Render)

---

## 👨‍💻 Author

**Shaik Razak**

**Full Stack Java Developer**

### Skills

* Java
* Spring Boot
* Spring Security
* MongoDB
* React.js
* Tailwind CSS
* REST APIs
* JWT Authentication
* Git & GitHub

---

## ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub. Your support is greatly appreciated!
