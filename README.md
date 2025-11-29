# User Management Web Application

A full-stack web application that provides user authentication (Signup/Login), a protected user home page, and an admin panel with full CRUD operations. The system uses sessions and cookies for secure access control.

## ✨ Features

### 👤 User Features
- User Signup
- User Login with validation
- Secure password storage (hashed)
- Sessions and cookies for authentication
- Protected Home Page
- Logout functionality

### 🛡️ Admin Panel
- Admin Login with validation
- Admin-only protected dashboard
- View all users
- Search users by name, email, or ID
- Create new users
- Edit existing users
- Delete users
- Separate session/cookie handling for admin

## 🗄️ Database
The application stores:
- User details (name, email, password)
- Admin credentials
- Session-related data

Works with MongoDB / MySQL.

## 🛠️ Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB 
- Authentication: Sessions + Cookies
- Security: Bcrypt

## 🔐 Authentication Flow
1. User/Admin submits login form  
2. Backend validates credentials  
3. Session is created  
4. Session ID stored in a cookie  
5. Protected routes verify session before access  

## 📁 Project Structure
```
project/
│── public/
│── views/
│── routes/
│── controllers/
│── models/
│── app.js
│── package.json
└── README.md
```

## ⚙️ Installation
### 1. Clone
```
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2. Install
```
npm install
```

### 3. Environment Variables
Create `.env`:
```
DB_URL=your_database_url
SESSION_SECRET=your_secret_key
```

### 4. Start
```
npm start
```
