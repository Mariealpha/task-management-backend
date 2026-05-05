# Task Management System (Backend)

## Project Status
This project is currently under development.

So far, the Authentication module has been implemented.

## Features Implemented
- User Registration
- Login with JWT Authentication
- Password hashing using bcrypt
- Protected routes

## Installation

1. Clone the repository
2. Run:
   npm install
3. Create a .env file:

JWT_SECRET=your_secret  
MONGO_URI=your_mongodb_uri  

## Run the project

npm run dev

## API Endpoints

POST /api/auth/register  
POST /api/auth/login  
GET /api/protected  

## Technologies Used
- Node.js
- Express
- MongoDB
- JWT
- bcrypt

## Notes
Other modules will be added by team members.