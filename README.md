👥 Person Management System (Full-Stack Dockerized)

This project is a containerized Full-Stack web application developed as part of the Web Development & Docker assignment. It features a React frontend, a Node.js (Express) backend, and a PostgreSQL database, all orchestrated using Docker Compose.

🚀 Features

Page 1: Registration Form

Modern UI for adding new personnel.

Client-side validation for mandatory fields and email format (Regex).

Real-time feedback messages for success or errors.

Page 2: People List

Dynamic table displaying all registered personnel.

CRUD Operations: Update (edit existing records) and Delete (with a confirmation dialog).

Backend & Security:

Server-side validation for data integrity.

Unique email constraint handling with specific HTTP status codes.

Infrastructure:

Automated database initialization with init.sql.

Environment variable configuration for secure database connections.

🛠️ Tech Stack

Frontend: React (Vite)

Backend: Node.js, Express.js

Database: PostgreSQL 16

Containerization: Docker & Docker Compose

📂 Project Structure

project-root/
├── docker-compose.yml    # Main service orchestration
├── .env.example          # Environment variable template
├── README.md             # Project documentation
├── db/
│   └── init.sql          # Database schema (Auto-initialization)
├── backend/              # Express API Service
│   ├── Dockerfile
│   ├── src/index.js      # API logic & DB connection
│   └── package.json
└── frontend/             # React UI Service
    ├── Dockerfile
    ├── src/App.jsx       # UI logic (Two-page system)
    └── package.json


⚙️ Setup & Installation

The application is fully dockerized, requiring zero local configuration.

Clone the repository.

Start the application:
Run the following command in the root directory:

docker compose up --build


Access the application:

Frontend UI: http://localhost:5173

Backend API: http://localhost:5001/api/people

📑 API Documentation

The API adheres to standard REST conventions and returns the following status codes as required:

Method

Endpoint

Description

Status Codes

GET

/api/people

Retrieve all records

200, 500

GET

/api/people/:id

Retrieve a specific record

200, 404, 500

POST

/api/people

Create a new person

201, 400, 409

PUT

/api/people/:id

Update an existing record

200, 400, 404, 409

DELETE

/api/people/:id

Remove a record

200, 404, 500

Error Handling

In case of a duplicate email entry, the API returns a 409 Conflict status:

{ "error": "EMAIL_ALREADY_EXISTS" }


🖼️ Screenshots

1. Registration Form (Page 1)

![alt text](image-4.png)

2. People List (Page 2)

![alt text](image-5.png)

3. CRUD Operations

![alt text](image-6.png)

![alt text](image-7.png)

![alt text](image-8.png)

![alt text](image-9.png)

🔐 Environment Variables

The application uses the following variables (provided in docker-compose.yml):

DB_HOST: db

DB_USER: postgres

DB_PASSWORD: postgres

DB_NAME: healthai_dev