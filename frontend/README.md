# AI Task Manager

## Project Overview

The AI Task Manager is a full-stack web application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application is designed to help users efficiently manage daily tasks through a secure and user-friendly interface.

The system incorporates JWT-based authentication for secure access and includes an AI-inspired task categorization feature that automatically classifies tasks into categories such as Work, Health, Education, Personal, and General based on task keywords.

---

# Features

## Authentication & Authorization

* User Registration
* User Login
* JWT Token Authentication
* Protected Routes

## Task Management

* Add New Tasks
* View Existing Tasks
* Delete Tasks
* Update Task Status
* Mark Tasks as Completed

## AI-Based Categorization

Tasks are automatically categorized based on predefined keywords.

Examples:

* Office Meeting → Work
* Gym Workout → Health
* Study React → Education
* Grocery Shopping → Personal

## Database Integration

* MongoDB Database Connectivity
* Data Management using Mongoose ODM

---

# Technology Stack

## Frontend

* React.js
* Vite
* Axios
* React Router DOM

## Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

## Database

* MongoDB

---

# Project Structure

```text id="f6p9yw"
ai-task-manager/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Installation and Setup Guide

## Prerequisites

Ensure the following software is installed on your system:

* Node.js
* MongoDB
* Git
* Visual Studio Code

---

# Backend Setup

## Step 1: Navigate to Backend Directory

```bash id="cmyo6o"
cd backend
```

---

## Step 2: Install Backend Dependencies

```bash id="h1f2mt"
npm install
```

---

## Step 3: Create Environment Variables

Create a `.env` file inside the `backend` directory and add the following:

```env id="d94ulv"
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## Step 4: Start Backend Server

```bash id="0x5cb1"
npm run dev
```

Expected Output:

```text id="wjlwm2"
Server running on port 8000
MongoDB Connected
```

---

# Frontend Setup

## Step 5: Navigate to Frontend Directory

Open a new terminal and run:

```bash id="f6j0ll"
cd frontend
```

---

## Step 6: Install Frontend Dependencies

```bash id="q7u6b7"
npm install
```

---

## Step 7: Start Frontend Application

```bash id="iqaqwx"
npm run dev
```

Expected Output:

```text id="0t5vwj"
Local: http://localhost:5173
```

---

# Application Workflow

1. Register a new user account.
2. Login using registered credentials.
3. Create and manage tasks from the dashboard.
4. Tasks are automatically categorized based on keywords.
5. Users can update task status to "Completed".
6. Tasks are securely stored in MongoDB.

---

# API Endpoints

## Authentication Routes

### Register User

```http id="0kvjlwm"
POST /api/auth/register
```

### Login User

```http id="p7rz6t"
POST /api/auth/login
```

---

# Task Routes

## Get All Tasks

```http id="mjlwm3"
GET /api/tasks
```

## Create New Task

```http id="ab2g0l"
POST /api/tasks
```

## Update Task Status

```http id="tnxny5"
PUT /api/tasks/:id
```

## Delete Task

```http id="iut8eh"
DELETE /api/tasks/:id
```

---

# AI Categorization Logic

The application automatically assigns categories using keyword-based logic.

| Keywords                  | Category  |
| ------------------------- | --------- |
| meeting, office, project  | Work      |
| gym, workout, exercise    | Health    |
| study, exam, assignment   | Education |
| shopping, family, grocery | Personal  |
| other tasks               | General   |


---

# Conclusion

The AI Task Manager demonstrates the implementation of a complete full-stack MERN application with authentication, database integration, protected routes, and intelligent task categorization. The project showcases practical skills in modern web development and backend API design.

---

# Author

Tushar Sharma

---

# License

This project is developed for educational, internship, and portfolio purposes.
