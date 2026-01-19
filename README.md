# SkillLaunch

SkillLaunch is a full-stack application for booking paid workshops and webinars, built with Spring Boot and React.

## Features

- **User Authentication**: Secure login and signup with JWT.
- **Workshop Browsing**: View available workshops with details (price, date, description).
- **Booking System**: Book workshops and manage your dashboard.
- **Payments**: Integrated Stripe payment processing for secure transactions.
- **Admin Dashboard**: backend capabilities for workshop management.
- **Responsive Design**: Modern UI built with basic CSS and React.

## Tech Stack

- **Frontend**: React, Redux Toolkit, React Router
- **Backend**: Java Spring Boot, Spring Security, Spring Data JPA
- **Database**: MySQL
- **Payments**: Stripe API

## Getting Started

DO NOT RUN `npm install` inside the frontend. The `node_modules` are pre-installed.

1.  **Backend**:
    -   Navigate to `backend` folder.
    -   Update `application.properties` with your MySQL credentials.
    -   Run the Spring Boot application.

2.  **Frontend**:
    -   Navigate to `frontend` folder.
    -   Run `npm start`.
