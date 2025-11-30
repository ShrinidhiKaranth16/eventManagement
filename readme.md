# 🎉 Virtual Event Management API

A robust Node.js + Express backend API for managing virtual events, user authentication, and participant registrations. Built with modern JavaScript (ES6+), this API provides a secure and scalable foundation for event management systems.

## ✨ Features

### 🔐 Authentication & Authorization
- **User Registration & Login** with JWT authentication
- **Role-based Access Control** (Organizer/Attendee)
- **Secure Password Hashing** using bcrypt
- **Token-based Authentication** with configurable expiration

### 📅 Event Management
- **CRUD Operations** for events (Create, Read, Update, Delete)
- **Organizer-Only** event modifications
- **In-memory Storage** for rapid development
- **Input Validation** for all endpoints

### 👥 Participant Management
- Event registration system
- Duplicate registration prevention
- Real-time participant tracking
- Role-based access control

### ✉️ Email Notifications
- Async/await powered email service
- Event lifecycle notifications
- Simulated email service for development
- Easy integration with real email providers

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd event-management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   PORT=3000
   JWT_SECRET=yourSuperSecretKey
   JWT_EXPIRES_IN=2h
   SALT_ROUNDS=10
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

   The API will be available at `http://localhost:3000`

## 📚 API Documentation

### Authentication

#### `POST /api/register`
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

**Response (201 Created):**
```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "organizer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### `POST /api/login`
Authenticate a user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "organizer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Events

#### `GET /api/events`
Get all events.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "id": "1",
    "title": "Tech Conference 2023",
    "description": "Annual technology conference",
    "date": "2023-12-15",
    "time": "09:00",
    "organizerId": "123",
    "participants": []
  }
]
```

#### `POST /api/events` (Organizer only)
Create a new event.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```json
{
  "title": "Team Workshop",
  "description": "Team building activities",
  "date": "2023-11-30",
  "time": "14:00"
}
```

**Response (201 Created):**
```json
{
  "id": "2",
  "title": "Team Workshop",
  "description": "Team building activities",
  "date": "2023-11-30",
  "time": "14:00",
  "organizerId": "123",
  "participants": []
}
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

**Test Coverage:**
- User registration and authentication
- Event CRUD operations
- Role-based access control
- Input validation
- Error handling

## 🏗 Project Structure

```
event-management/
├── app.js              # Main application entry point
├── package.json        # Project dependencies and scripts
├── .env.example        # Environment variables template
├── routes/             # API route handlers
│   ├── auth.js         # Authentication routes
│   └── events.js       # Event management routes
├── services/           # Business logic
│   ├── userService.js  # User-related operations
│   ├── eventService.js # Event-related operations
│   └── emailService.js # Email notification service
├── middlewares/        # Express middlewares
│   └── auth.js         # Authentication middleware
└── tests/              # Test files
    └── app.test.js     # API test suite
```

## 🚀 Deployment

1. Set `NODE_ENV=production` in your environment variables
2. Update `JWT_SECRET` with a strong, unique value
3. Consider using PM2 or similar process manager for production
4. For production, replace the in-memory storage with a database

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Express.js
- Tested with Jest and Supertest
- Inspired by modern API design patterns

## 📬 Contact

For any questions or feedback, please open an issue in the repository.