import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Get enrolled courses for a student
// @route   GET /api/student/courses
// @access  Private (Student only)
const getEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: req.user._id }).populate('courseId');
    const courses = enrollments.map(enrollment => enrollment.courseId);
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get available courses for a student based on their department
// @route   GET /api/student/available-courses
// @access  Private (Student only)
const getAvailableCourses = async (req, res) => {
  try {
    // Get the student's department
    const student = await User.findById(req.user._id).select('department');
    
    if (!student || !student.department) {
      return res.status(400).json({ message: 'Student department not found' });
    }

    // Get courses that belong to the student's department
    const availableCourses = await Course.find({ department: student.department });

    // Get already enrolled course IDs to exclude them
    const enrolledCourses = await Enrollment.find({ studentId: req.user._id }).select('courseId');
    const enrolledCourseIds = enrolledCourses.map(enrollment => enrollment.courseId.toString());

    // Filter out already enrolled courses
    const filteredCourses = availableCourses.filter(course => 
      !enrolledCourseIds.includes(course._id.toString())
    );

    res.json(filteredCourses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Enroll student in a course
// @route   POST /api/student/enroll-course
// @access  Private (Student only)
const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    // Validate courseId
    if (!courseId) {
      return res.status(400).json({ message: 'Course ID is required' });
    }

    // Get the student's department
    const student = await User.findById(req.user._id).select('department');
    
    if (!student || !student.department) {
      return res.status(400).json({ message: 'Student department not found' });
    }

    // Verify that the course belongs to the student's department
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.department !== student.department) {
      return res.status(403).json({ message: 'Cannot enroll in course from another department' });
    }

    // Check if student is already enrolled in this course
    const existingEnrollment = await Enrollment.findOne({
      studentId: req.user._id,
      courseId: courseId
    });

    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Create the enrollment
    const enrollment = await Enrollment.create({
      studentId: req.user._id,
      courseId: courseId
    });

    res.status(201).json({ 
      message: 'Successfully enrolled in course',
      enrollment
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Unenroll student from a course
// @route   DELETE /api/student/unenroll-course/:courseId
// @access  Private (Student only)
const unenrollFromCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    // Validate courseId
    if (!courseId) {
      return res.status(400).json({ message: 'Course ID is required' });
    }

    // Check if enrollment exists
    const existingEnrollment = await Enrollment.findOne({
      studentId: req.user._id,
      courseId: courseId
    });

    if (!existingEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    // Remove the enrollment
    await Enrollment.deleteOne({
      _id: existingEnrollment._id
    });

    res.json({ message: 'Successfully unenrolled from course' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get grades for a student
// @route   GET /api/student/grades
// @access  Private (Student only)
const getGrades = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: req.user._id }).populate('courseId', 'title code');
    const grades = enrollments.map(enrollment => ({
      course: enrollment.courseId,
      grade: enrollment.grade,
    }));
    res.json(grades);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export {
  getEnrolledCourses,
  getAvailableCourses,
  enrollInCourse,
  unenrollFromCourse,
  getGrades
};