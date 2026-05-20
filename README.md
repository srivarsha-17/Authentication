# MERN Authentication Practice Project

A beginner-friendly MERN Stack authentication project built to understand how authentication works using JWT (JSON Web Tokens).

This project was created mainly for learning and practicing core MERN Stack authentication concepts such as login/signup flow, JWT token generation, password hashing, middleware authorization, MongoDB integration, and frontend-backend communication.

---

# Features

- User Signup & Login
- JWT Token Authentication
- Password Hashing using bcrypt
- Protected Routes using Middleware
- Token Storage using localStorage
- Form Handling using React
- Backend Validation using Joi
- API Testing using Postman
- MongoDB Database Integration
- Role-Based Authentication Basics
- Toast Notifications using React-Toastify

---

# Tech Stack

## Frontend
- React.js
- React Router DOM
- React Toastify
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- MongoDB Compass

## Authentication & Security
- JWT (JSON Web Tokens)
- bcrypt

## Validation
- Joi

## Testing
- Postman

---

# Main Concepts Learned

## Authentication using JWT

- JWT tokens are generated after successful login.
- Tokens contain encoded user information such as:
  - email
  - user ID
  - role
- Tokens are signed using a secret key.
- Tokens are stored in localStorage on the frontend.
- Protected routes verify the token before allowing access.

---

# Password Security using bcrypt

- Passwords are hashed before storing in MongoDB.
- bcrypt automatically adds salting.
- Same passwords produce different hashes.
- Helps prevent rainbow table attacks.

---

# Middleware & Authorization

Custom `auth.js` middleware is used to:

- Check whether a token exists
- Verify the JWT token
- Decode user details
- Allow access to protected routes

---

# Validation using Joi

Joi is used in the backend to validate incoming request data before processing.

Example validations:
- Email format
- Password length
- Required fields

---

# Frontend Concepts Practiced

- React forms
- Login & Signup pages
- Fetch API
- localStorage handling
- Route navigation
- Toast notifications

---

# API Testing

Postman was used to:
- Test login/signup routes
- Send request bodies
- Verify success/failure responses
- Test protected routes

---

# Environment Variables

Create a `.env` file in the backend folder.

Example:

```env
MONGO_CONN=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

# Installation

## Clone the repository

```bash
git clone https://github.com/srivarsha-17/Authentication.git
```

## Install frontend dependencies

```bash
npm install
```

## Install backend dependencies

```bash
npm install
```

## Run the frontend

```bash
npm run dev
```

## Run the backend

```bash
npm start
```

---

# Future Improvements

- Refresh Tokens
- Cookie-based Authentication
- Email Verification
- Forgot Password Feature
- Role-Based Dashboard Access
- Deployment

---

# Purpose of this Project

This project was built mainly for learning and understanding:

- How authentication works in MERN Stack
- How JWT tokens work internally
- How passwords are secured
- How frontend and backend communicate
- How protected routes are implemented

This is a practice and learning-focused project rather than a production-level authentication system.
