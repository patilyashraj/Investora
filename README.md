# Zerodha Clone Project

A full-stack clone of the Zerodha trading platform with the following components:

## Project Structure

- `frontend/` - Landing page and marketing website
- `dashboard/` - Trading dashboard application
- `backend/` - Node.js backend server with MongoDB

## Features

- User Authentication (Login/Signup)
- Trading Dashboard
- Portfolio Management
- Order Placement
- Holdings & Positions Tracking

## Technology Stack

- Frontend: React.js
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT

## Installation

1. Clone the repository
2. Install dependencies:
```bash
# Install backend dependencies
cd backend
npm install

# Install dashboard dependencies
cd ../dashboard
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Start the applications:
```bash
# Start backend server
cd backend
npm start

# Start dashboard
cd ../dashboard
npm start

# Start frontend
cd ../frontend
npm start
```

## Environment Variables

Create a .env file in the backend directory with:
```
MONGO_URL=your_mongodb_connection_string
PORT=3002
```
