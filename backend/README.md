# UnivSync Backend - Authentication System

Complete authentication system with MySQL, JWT, and Google OAuth.

## Features

✅ Email/Password Authentication  
✅ Google OAuth 2.0  
✅ JWT Token-based Authorization  
✅ MySQL Database  
✅ Password Hashing (bcrypt)  
✅ Session Management  
✅ Protected Routes  

## Setup Instructions

### 1. Install MySQL
Make sure MySQL is installed and running on your system.

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Update these values in `.env`:
- `DB_PASSWORD` - Your MySQL password
- `DB_NAME` - Database name (default: univsync_db)
- `JWT_SECRET` - Your secret key for JWT
- `SESSION_SECRET` - Your session secret key
- `GOOGLE_CLIENT_ID` - Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET` - Your Google OAuth Client Secret

### 3. Setup Database
Run the setup script to create database and tables:

```bash
npm run setup-db
```

### 4. Get Google OAuth Credentials (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/auth/google/callback`
6. Copy Client ID and Client Secret to `.env`

### 5. Start the Server

```bash
npm run dev
```

Server will run on `http://localhost:3000`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/logout` | Logout user | No |
| GET | `/auth/google` | Initiate Google OAuth | No |
| GET | `/auth/google/callback` | Google OAuth callback | No |

### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "college": "ABC University"
}
```

### Login User
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
```bash
GET /auth/me
Authorization: Bearer <your_jwt_token>
```

### Response Format

Success Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "college": "ABC University"
  }
}
```

Error Response:
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## Database Schema

### users
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR 255)
- email (VARCHAR 255, UNIQUE)
- password (VARCHAR 255)
- college (VARCHAR 255)
- google_id (VARCHAR 255, UNIQUE)
- profile_picture (VARCHAR 500)
- auth_provider (ENUM: 'local', 'google')
- is_verified (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### user_progress
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY)
- tests_taken (INT)
- mock_interviews (INT)
- skills_mastered (INT)
- target_companies (INT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Security Features

- Passwords hashed using bcrypt
- JWT tokens for stateless authentication
- HTTP-only session cookies
- CORS enabled for frontend
- Input validation using express-validator
- SQL injection prevention using parameterized queries

## Tech Stack

- **Node.js** - Runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **Passport.js** - Authentication middleware
- **JWT** - Token-based auth
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
