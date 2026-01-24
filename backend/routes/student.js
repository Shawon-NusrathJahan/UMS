import express from "express";
const router = express.Router();
import { protect } from "../middleware/auth.js";
import roleCheck from "../middleware/roleCheck.js";
import { getEnrolledCourses, getAvailableCourses, enrollInCourse, unenrollFromCourse, getGrades } from "../controllers/studentController.js";

// All routes require authentication and student role
router.use(protect);
router.use(roleCheck('student'));

// @route   GET /api/student/courses
router.get('/courses', getEnrolledCourses);

// @route   GET /api/student/available-courses
router.get('/available-courses', getAvailableCourses);

// @route   POST /api/student/enroll-course
router.post('/enroll-course', enrollInCourse);

// @route   DELETE /api/student/unenroll-course/:courseId
router.delete('/unenroll-course/:courseId', unenrollFromCourse);

// @route   GET /api/student/grades
router.get('/grades', getGrades);

export default router;