import User from '../models/User.js';
import Department from '../models/Department.js';
import Course from '../models/Course.js';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin only)
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    user.role = role;
    await user.save();
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin only)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all departments
// @route   GET /api/admin/departments
// @access  Private (Admin only)
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({}).populate('facultyHead', 'name email');
    res.json(departments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a department
// @route   POST /api/admin/departments
// @access  Private (Admin only)
const createDepartment = async (req, res) => {
  try {
    const { name, code, description, facultyHead } = req.body;

    // Validate fields
    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'Department name is required' });
    }
    if (!code || code.trim() === '') {
      return res.status(400).json({ message: 'Department code is required' });
    }

    // Check for duplicates
    const existingDept = await Department.findOne({ 
      $or: [
        { name: name.trim() },
        { code: code.trim().toUpperCase() }
      ]
    });
    
    if (existingDept) {
      if (existingDept.name === name.trim()) {
        return res.status(400).json({ message: 'Department with this name already exists' });
      }
      return res.status(400).json({ message: 'Department with this code already exists' });
    }

    const department = await Department.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      description: description?.trim(),
      facultyHead: facultyHead || undefined,
    });
    res.status(201).json(department);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating department' });
  }
};

// @desc    Update a department
// @route   PUT /api/admin/departments/:id
// @access  Private (Admin only)
const updateDepartment = async (req, res) => {
  try {
    const { name, code, description, facultyHead } = req.body;
    
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    // Check for duplicates if name or code is changed
    if (name && name.trim() !== department.name) {
      const existing = await Department.findOne({ name: name.trim() });
      if (existing) return res.status(400).json({ message: 'Name already taken' });
      department.name = name.trim();
    }
    
    if (code && code.trim().toUpperCase() !== department.code) {
      const existing = await Department.findOne({ code: code.trim().toUpperCase() });
      if (existing) return res.status(400).json({ message: 'Code already taken' });
      department.code = code.trim().toUpperCase();
    }

    if (description !== undefined) department.description = description.trim();
    if (facultyHead !== undefined) department.facultyHead = facultyHead || undefined;

    await department.save();
    res.json(department);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating department' });
  }
};

// @desc    Delete a department
// @route   DELETE /api/admin/departments/:id
// @access  Private (Admin only)
const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: 'Department deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all students
// @route   GET /api/admin/students
// @access  Private (Admin only)
const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all faculty
// @route   GET /api/admin/faculty
// @access  Private (Admin only)
const getFaculty = async (req, res) => {
  try {
    const faculty = await User.find({ role: 'faculty' }).select('-password');
    res.json(faculty);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all courses
// @route   GET /api/admin/courses
// @access  Private (Admin only)
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({}).populate('facultyId', 'name email');
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching courses' });
  }
};

// @desc    Create a course
// @route   POST /api/admin/courses
// @access  Private (Admin only)
const createCourse = async (req, res) => {
  try {
    const { title, code, department, description, credits, facultyId } = req.body;

    // Basic validation
    if (!title || !code || !department || !credits) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check for duplicate course code
    const existingCourse = await Course.findOne({ code: code.trim().toUpperCase() });
    if (existingCourse) {
      return res.status(400).json({ message: 'Course with this code already exists' });
    }

    const course = await Course.create({
      title: title.trim(),
      code: code.trim().toUpperCase(),
      department,
      description: description?.trim(),
      credits,
      facultyId: facultyId || undefined,
    });
    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating course' });
  }
};

// @desc    Update a course
// @route   PUT /api/admin/courses/:id
// @access  Private (Admin only)
const updateCourse = async (req, res) => {
  try {
    const { title, code, department, description, credits, facultyId } = req.body;
    
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check for duplicates if code is changed
    if (code && code.trim().toUpperCase() !== course.code) {
      const existing = await Course.findOne({ code: code.trim().toUpperCase() });
      if (existing) return res.status(400).json({ message: 'Course code already taken' });
      course.code = code.trim().toUpperCase();
    }

    if (title) course.title = title.trim();
    if (department) course.department = department;
    if (description !== undefined) course.description = description.trim();
    if (credits !== undefined) course.credits = credits;
    if (facultyId !== undefined) course.facultyId = facultyId || undefined;

    await course.save();
    res.json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating course' });
  }
};

// @desc    Create a student
// @route   POST /api/admin/students
// @access  Private (Admin only)
const createStudent = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Email validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // Password length validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const student = await User.create({
      name,
      email,
      password,
      role: 'student',
      department: department || undefined,
    });

    res.status(201).json({
      _id: student._id,
      name: student.name,
      email: student.email,
      role: student.role,
      department: student.department,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating student' });
  }
};

// @desc    Create a faculty member
// @route   POST /api/admin/faculty
// @access  Private (Admin only)
const createFaculty = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Email validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    // Password length validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const faculty = await User.create({
      name,
      email,
      password,
      role: 'faculty',
      department: department || undefined,
    });

    res.status(201).json({
      _id: faculty._id,
      name: faculty.name,
      email: faculty.email,
      role: faculty.role,
      department: faculty.department,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating faculty' });
  }
};

// @desc    Update a user
// @route   PUT /api/admin/users/:id
// @access  Private (Admin only)
const updateUser = async (req, res) => {
  try {
    const { name, email, department } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      user.email = email;
    }

    if (name) user.name = name;
    if (department !== undefined) user.department = department || undefined;

    await user.save();
    
    // Return user without password
    const updatedUser = await User.findById(user._id).select('-password');
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating user' });
  }
};

export {
  getUsers,
  updateUserRole,
  updateUser,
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
  createFaculty
};