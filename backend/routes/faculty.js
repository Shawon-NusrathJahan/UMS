import express from "express";
const router = express.Router();
import { protect } from "../middleware/auth.js";
import roleCheck from "../middleware/roleCheck.js";
import {
  getFacultyProfile,
  updateFacultyProfile,
  getMyCourses,
  getCourseDetails,
  getCourseStudents,
  updateGrade,
  createCourse,
  updateCourse,
  deleteCourse,
  getAllStudents
} from "../controllers/facultyController.js";

// All routes require authentication and faculty role
router.use(protect);
router.use(roleCheck('faculty'));

// Profile
router.get("/profile", getFacultyProfile);
router.put("/profile", updateFacultyProfile);

// Courses
router.get("/courses", getMyCourses);
router.post("/courses", createCourse);
router.put("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);
router.get("/courses/:id", getCourseDetails);

// Students in courses
router.get("/courses/:id/students", getCourseStudents);

// All students in all courses for the faculty
router.get("/students", getAllStudents);

// Grades
router.put("/enrollments/:id/grade", updateGrade);

export default router;