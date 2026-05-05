# PickRide

PickRide is a full-stack MERN ride-sharing web application that connects users traveling in the same direction, allowing them to share rides, reduce travel costs, and optimize vehicle usage.

## Project Overview

PickRide enables users to act as drivers, passengers, or both. Users can create rides, search for rides based on source and destination, instantly book available rides, pre-book future rides, and communicate with ride creators directly.

The goal of this project is to reduce travel costs, traffic congestion, and support eco-friendly commuting through shared transportation.

## Problem Statement

Daily commuting is often expensive, inefficient, and contributes to traffic congestion. Many vehicles operate with empty seats, leading to wasted resources.

PickRide solves this problem by allowing users traveling in the same direction to share rides, reduce costs, and improve transportation efficiency.

## Features

- User authentication and authorization
- Profile management
- Ride creation and management
- Destination-based ride matching
- Instant ride booking
- Pre-booking for future rides
- In-app communication
- Ride ratings and reviews

## Tech Stack

### Frontend
- React.js
- Vite
- React Hooks
- Context API
- React Router DOM
- Axios
- Tailwind CSS
- Shadcn UI
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt.js
- Multer
- Cloudinary

### Database
- MongoDB Atlas

## Architecture

PickRide follows a client-server architecture:

Frontend (React) → REST API (Express) → MongoDB → Response to Frontend

- The frontend handles UI and user interactions
- The backend manages business logic and APIs
- MongoDB stores users, rides, bookings, and reviews

## Setup Instructions

### Backend
```bash
cd server
npm install
npm run dev

### Frontend
cd client
npm install
npm run dev

Environment Variables
Create a .env file inside the server folder:
PORT=8080
MONGO=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ORIGIN=http://localhost:5173

What I Learned

Through this project, I gained hands-on experience in:

Full-stack MERN architecture
REST API development
Authentication and authorization
MongoDB integration
Frontend-backend communication
Real-world state management
Environment configuration and deployment