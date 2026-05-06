# Student Course Management System

A professional full-stack platform for managing student course enrollments, architected with a focus on scalability, security, and performance. Built using the modern MERN stack with a GraphQL API layer.

---

## Overview

This project is a comprehensive student enrollment system that demonstrates advanced full-stack engineering patterns. It allows students to manage their academic journey through a secure, high-performance interface while providing administrators (system-wide views) transparency into enrollment data.

## Tech Stack & Engineering Choices

### Frontend
- **React (Vite):** Utilized Functional Components, Custom Hooks, and Context API for global state management (Auth & Notifications).
- **Apollo Client:** Managed complex data fetching, caching, and optimistic UI updates.
- **React Bootstrap:** Implemented a responsive, mobile-first design with professional UI components like Modals and Toast notifications.

### Backend
- **Node.js & Express:** The foundational runtime and web framework.
- **Apollo Server (GraphQL):** Provided a flexible, strongly-typed API layer.
- **MongoDB & Mongoose:** Used for document-oriented storage with schema-level validation and middleware.
- **Zod:** Implemented a robust validation layer for all incoming mutation data.
- **DataLoader:** Solved the "N+1 Problem" by batching and caching database requests, significantly reducing server load.

---

## Professional Highlights

### 1. Advanced Architecture
- **Modular GraphQL Schema:** Instead of a monolithic schema file, the project uses a modular design where type definitions and resolvers are split by domain (Student, Course). This ensures the codebase remains maintainable as the application scales.
- **Centralized Authentication:** Implemented a secure authentication flow using **JWT (JSON Web Tokens)** stored in **HTTP-only cookies**, protecting against XSS attacks.

### 2. Performance Engineering
- **N+1 Query Prevention:** Integrated `DataLoader` for relational data (resolving Courses for Students and vice-versa). This batches multiple database IDs into a single efficient query, optimizing response times for complex data views.
- **Smart Cache Management:** Utilized Apollo's `update` function to modify local cache after mutations, providing an "instant" feel to the UI without redundant network refetches.

### 3. Security & Integrity
- **Mongoose Middleware:** Automated security logic by using `pre('save')` hooks for transparent password hashing via `bcrypt`.
- **Server-Side Validation:** All inputs are strictly validated using `Zod` schemas before hitting the database, ensuring zero "garbage data" entry and providing specific, user-friendly error feedback.

### 4. Refined User Experience (UX)
- **Real-time Discovery:** Implemented client-side filtering on all list pages, allowing users to search through thousands of records instantly.
- **Intuitive Workflows:** Replaced standard browser alerts with professional React Bootstrap Modals for destructive actions (like dropping a course) and Toast notifications for success/error feedback.

---

## Project Structure

```text
├── graphql-server/               # Backend Server
│   ├── config/                   # Configuration (Mongoose, Env vars)
│   ├── loaders/                  # DataLoaders (N+1 Performance Fixes)
│   ├── models/                   # Mongoose Database Models
│   ├── resolvers/                # Modular GraphQL Resolvers
│   │   ├── index.js              # Resolver Merging Logic
│   │   └── student.resolvers.js  # Domain-specific Logic
│   ├── schemas/                  # Modular GraphQL Type Definitions
│   ├── utils/                    # Shared Helpers (Auth Guard, etc.)
│   ├── validation/               # Zod Validation Schemas
│   └── server.js                 # Application Entry Point
│
└── react-client/                 # Frontend Application
    ├── src/
    │   ├── components/           # Functional React Components
    │   ├── context/              # Global State (AuthContext, NotificationContext)
    │   ├── graphql.js            # Centralized Queries & Mutations
    │   ├── apolloClient.js       # Apollo Provider Configuration
    │   └── main.jsx              # App Root & Provider Wrapping
    └── index.css                 # Global Styles & Browser Normalization
```

---

## Setup & Installation

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/aislandmin/Student_Course_System_Using_Graphql.git

# Install Server dependencies
cd graphql-server
npm install

# Install Client dependencies
cd ../react-client
npm install
```

### 3. Database Seeding
Initialize the database with sample students and course offerings:
```bash
cd graphql-server
node seedStudentsCourses.js
```

### 4. Running the App
```bash
# Start Backend (with nodemon)
cd graphql-server
npm run dev

# Start Frontend
cd react-client
npm run dev
```

---

## Screenshots

![Dashboard](./screenshots/screenshot1-dashboard.png)

![Confirm Drop Course](./screenshots/screenshot2-confirmdropcourse.png)

![All Courses](./screenshots/screenshot3-allcourses.png)

![All Students](./screenshots/screenshot4-allstudents.png)

---

**Developed with focus on engineering excellence and clean code principles.**
