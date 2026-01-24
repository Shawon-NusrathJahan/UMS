# UMS Backend

This is the backend for the University Management System (UMS) built with Node.js, Express, MongoDB, and Mongoose.

## Features

- User authentication with JWT
- Role-based access control (Student, Faculty, Admin)
- Course management
- Enrollment and grading system
- Department management
- Announcements system
- Audit logging

## Installation

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ums
   JWT_SECRET=your_jwt_secret_here
   ```

4. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Student Routes (Protected, Student role required)
- `GET /api/student/courses` - Get enrolled courses
- `GET /api/student/grades` - Get grades

### Faculty Routes (Protected, Faculty role required)
- `GET /api/faculty/courses` - Get courses taught by faculty
- `POST /api/faculty/courses` - Create a new course
- `PUT /api/faculty/courses/:id` - Update a course
- `DELETE /api/faculty/courses/:id` - Delete a course
- `GET /api/faculty/courses/:id/students` - Get students enrolled in a course
- `PUT /api/faculty/enrollments/:id/grade` - Assign grade to a student

### Admin Routes (Protected, Admin role required)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/role` - Update user role
- `DELETE /api/admin/users/:id` - Delete a user
- `GET /api/admin/departments` - Get all departments
- `POST /api/admin/departments` - Create a department
- `PUT /api/admin/departments/:id` - Update a department
- `DELETE /api/admin/departments/:id` - Delete a department

### Announcements (Protected)
- `GET /api/announcements` - Get announcements for user
- `POST /api/announcements` - Create announcement (Admin only)

## Frontend Integration

### Install Axios in Frontend

Add axios to your frontend dependencies:
```
npm install axios
```

### Example Axios Calls

#### Login
```javascript
import axios from 'axios';

const loginUser = async (email, password) => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email,
      password,
    });
    const { token, role, ...userData } = response.data;
    // Store token in localStorage or context
    localStorage.setItem('token', token);
    // Redirect based on role
    if (role === 'student') {
      // Redirect to student dashboard
    } else if (role === 'faculty') {
      // Redirect to faculty dashboard
    } else if (role === 'admin') {
      // Redirect to admin dashboard
    }
    return response.data;
  } catch (error) {
    console.error('Login failed:', error.response.data.message);
  }
};
```

#### Protected Route Example
```javascript
import axios from 'axios';

// Set default authorization header
axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`;

const fetchStudentCourses = async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/student/courses');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch courses:', error.response.data.message);
  }
};
```

#### Update AuthContext for API Integration

```jsx
import { createContext, useState } from "react";
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });
      const userData = response.data;
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", userData.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
      return userData;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## Additional Features Suggestions

1. **Notifications System**: Add a Notification model and routes for real-time notifications.
2. **File Upload**: Integrate multer for uploading course materials or assignments.
3. **Email Integration**: Use nodemailer for sending emails (e.g., password reset, announcements).
4. **Advanced Audit Logs**: Store logs in database instead of files for better querying.
5. **Pagination**: Add pagination to list endpoints for better performance.
6. **Input Validation**: Use libraries like Joi or express-validator for request validation.
7. **Rate Limiting**: Implement rate limiting to prevent abuse.
8. **API Documentation**: Use Swagger for API documentation.

## Database Setup

Make sure MongoDB is running locally or update the MONGO_URI in .env to point to your MongoDB instance.

## Security Notes

- Change the JWT_SECRET to a strong, random string in production.
- Use HTTPS in production.
- Implement proper input sanitization.
- Consider adding refresh tokens for better security.