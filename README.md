# Task 3: User Authentication & Authorization System

A secure full-stack user authentication and route protection system built with Node.js, Express, MySQL, bcrypt, and JSON Web Tokens (JWT).

- **GitHub Repository:https://github.com/Soniya1239/task3-auth-system
- - Google drive link:https://drive.google.com/drive/folders/1D9Vz9iuTb4KW-2jmriPwTvLqbQ2oOvDe?usp=drive_link

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Security:** `bcrypt` (password hashing), `jsonwebtoken` (JWT session tokens), `dotenv`

## Setup & Run Instructions
1. **Clone the Repository:**
   ```bash
   git clone https://github.com.git
   cd task3-auth-system
   ```
2. **Database Setup:**
   - Open MySQL or phpMyAdmin and run `schema.sql` to create the `users` table.
3. **Environment Configuration:**
   - Create a `.env` file in the project root:
     ```env
     PORT=5000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=auth_db
     JWT_SECRET=your_super_secret_jwt_key
     ```
4. **Install & Run:**
   ```bash
   npm install
   node server.js
   ```

## API Endpoint Documentation

### 1. Register User
- **Endpoint:** `POST /api/auth/register`
- **Request Body:**
  ```json
  {
    "name": "Soniya",
    "email": "soniya@example.com",
    "password": "Password123"
  }
  ```
- **Success Response (`201 Created`):**
  ```json
  {
    "message": "User registered successfully"
  }
  ```

### 2. Login User
- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "soniya@example.com",
    "password": "Password123"
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 3. Protected Dashboard Route
- **Endpoint:** `GET /api/auth/dashboard`
- **Headers:** `Authorization: Bearer <your_jwt_token>`
- **Success Response (`200 OK`):** Returns authenticated user profile data. Returns `401 Unauthorized` if the token is missing or invalid.

## Security Notes
- **Password Hashing:** Plain-text passwords are never stored in MySQL; all passwords are salted and hashed using `bcrypt` before database insertion.
- **Token Expiration & Verification:** JWTs are signed using a server-side `JWT_SECRET` with an expiration window, and `authMiddleware.js` validates every request to protected routes.
- **Environment Protection:** Sensitive credentials and secrets are isolated in `.env` and excluded from version control via `.gitignore`.
