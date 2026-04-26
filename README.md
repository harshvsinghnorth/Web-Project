# Jan Manch – Civic Complaint Portal

Jan Manch is a full-stack web application designed to facilitate communication between citizens and local authorities. It provides a centralized platform for reporting public grievances and tracking resolution progress.

## Overview
The application is built using a Model-View-Controller (MVC) architecture to ensure modularity and ease of maintenance. It handles user authentication, data persistence for complaints, and dynamic content rendering.

## Technical Stack
- Backend: Node.js, Express.js
- Frontend: EJS (Embedded JavaScript), CSS
- Database: MongoDB with Mongoose
- Authentication: JWT / Session Management
- Environment Management: Dotenv

## Core Features
- User Authentication: Secure registration and login for citizens.
- Complaint Management: Ability to submit, view, and track the status of civic issues.
- Dynamic Content: Server-side rendering of data for the Mission, Story, and Dashboard.
- Admin Capabilities: Integrated backend logic for updating complaint status and management.

## Project Structure
- config/: Database connection logic
- controllers/: Route handlers and business logic
- models/: Mongoose schemas for Users and Complaints
- public/: Static files (CSS, client-side JS)
- routes/: API and Page route definitions
- views/: EJS templates for the UI
- server.js: Main entry point of the application
- .env: Configuration variables
