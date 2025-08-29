# Zerodha Clone Project

A full-stack clone of the Zerodha trading platform with the following components:

## Project Structure

- `frontend/` - Landing page with authentication (Login/Signup) - Port 3000
- `dashboard/` - Protected trading dashboard application - Port 3001
- `backend/` - Node.js backend server with MongoDB - Port 3002

## Features

- **Frontend Authentication**: Login and Signup forms in the main landing page
- **Seamless Integration**: Signup/Login from frontend redirects to dashboard
- **Protected Dashboard**: Trading dashboard requires authentication
- **Portfolio Management**: Track holdings and positions
- **Order Placement**: Place and manage trading orders
- **JWT Security**: Secure authentication with JWT tokens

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
# Start backend server (Port 3002)
cd backend
npm start

# Start dashboard (Port 3001)
cd ../dashboard
npm start

# Start frontend (Port 3000)
cd ../frontend
npm start
```

## How It Works

1. **Frontend (Port 3000)**: Users visit the landing page
2. **Authentication**: Users can login or signup from the frontend
3. **Redirect**: After successful authentication, users are redirected to dashboard
4. **Dashboard (Port 3001)**: Protected trading interface
5. **Logout**: Users are redirected back to frontend after logout

## Environment Variables

Create a .env file in the backend directory with:
```
MONGO_URL=your_mongodb_connection_string
PORT=3002
```
