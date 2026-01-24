import express from "express";
const router = express.Router();
import { protect } from "../middleware/auth.js";
import roleCheck from "../middleware/roleCheck.js";
import {
  getUsers,
  updateUserRole,
  deleteUser,
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getStudents,
  getFaculty,
  getCourses,
  createCourse,
  updateCourse,
  createStudent,
  createFaculty,
  updateUser,
} from "../controllers/adminController.js";

// All routes require authentication and admin role (except public departments)
router.get('/departments/public', async (req, res) => {
  const Department = await import('../models/Department.js');
  try {
    const departments = await Department.default.find({}).select('name');
    res.json(departments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching departments' });
  }
});

router.use(protect);
router.use(roleCheck('admin'));

// User management
// @route   GET /api/admin/users
router.get('/users', getUsers);

// @route   GET /api/admin/students
router.get('/students', getStudents);

// @route   POST /api/admin/students
router.post('/students', createStudent);

// @route   GET /api/admin/faculty
router.get('/faculty', getFaculty);

// @route   POST /api/admin/faculty
router.post('/faculty', createFaculty);

// @route   PUT /api/admin/users/:id
router.put('/users/:id', updateUser);

// @route   PUT /api/admin/users/:id/role
router.put('/users/:id/role', updateUserRole);

// @route   DELETE /api/admin/users/:id
router.delete('/users/:id', deleteUser);

// Department management
// @route   GET /api/admin/departments
router.get('/departments', getDepartments);

// @route   POST /api/admin/departments
router.post('/departments', createDepartment);

// @route   PUT /api/admin/departments/:id
router.put('/departments/:id', updateDepartment);

// @route   DELETE /api/admin/departments/:id
router.delete('/departments/:id', deleteDepartment);

// Course management
// @route   GET /api/admin/courses
router.get('/courses', getCourses);

// @route   POST /api/admin/courses
router.post('/courses', createCourse);

// @route   PUT /api/admin/courses/:id
router.put('/courses/:id', updateCourse);

export default router;