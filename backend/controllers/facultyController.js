import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import User from "../models/User.js";

// Functions
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({ facultyId: req.user._id });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const createCourse = async (req, res) => {
  try {
    const { title, code, department, credits } = req.body;
    const course = await Course.create({
      title,
      code,
      department,
      credits,
      facultyId: req.user._id,
    });
    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course || course.facultyId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Course not found' });
    }
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedCourse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course || course.facultyId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Course not found' });
    }
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getEnrolledStudents = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course || course.facultyId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Course not found' });
    }
    const enrollments = await Enrollment.find({ courseId: req.params.id }).populate('studentId', 'name email');
    const students = enrollments.map(enrollment => enrollment.studentId);
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const assignGrade = async (req, res) => {
  try {
    const { grade } = req.body;
    const enrollment = await Enrollment.findById(req.params.id).populate('courseId');
    if (!enrollment || enrollment.courseId.facultyId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    enrollment.grade = grade;
    await enrollment.save();
    res.json(enrollment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Already exported functions
export const getFacultyProfile = async (req, res) => {
  const faculty = await User.findById(req.user.id).select("-password");
  res.json(faculty);
};

export const updateFacultyProfile = async (req, res) => {
  const faculty = await User.findById(req.user.id);

  faculty.name = req.body.name || faculty.name;
  faculty.department = req.body.department || faculty.department;
  faculty.phone = req.body.phone || faculty.phone;

  await faculty.save();
  res.json({ message: "Profile updated", faculty });
};

const getMyCourses = async (req, res) => {
  const courses = await Course.find({ facultyId: req.user._id });
  res.json(courses);
};

const getCourseDetails = async (req, res) => {
  const course = await Course.findById(req.params.id).populate("materials");

  if (course.facultyId.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Unauthorized" });

  res.json(course);
};

const getCourseStudents = async (req, res) => {
  const course = await Course.findById(req.params.id);
  
  if (!course || course.facultyId.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Course not found' });
  }
  
  const enrollments = await Enrollment.find({ courseId: req.params.id }).populate('studentId', 'name email studentId');
  
  // Format the response to match what the frontend expects
  const formattedEnrollments = enrollments.map(enrollment => ({
    ...enrollment._doc,
    student: {
      ...enrollment.studentId._doc
    }
  }));
  
  res.json(formattedEnrollments);
};

const updateGrade = async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id).populate('courseId');
  
  if (!enrollment || enrollment.courseId.facultyId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Unauthorized' });
  }
  
  // Validate grade value
  const validGrades = ['A', 'B', 'C', 'D', 'F'];
  let newGrade = req.body.grade;
  
  if (newGrade === '' || newGrade === null || newGrade === undefined) {
    newGrade = null; // Set to null for empty values
  } else if (!validGrades.includes(newGrade)) {
    return res.status(400).json({ message: 'Invalid grade value' });
  }
  
  enrollment.grade = newGrade;
  await enrollment.save();

  res.json({ message: "Grade updated" });
};

// Get all students enrolled in courses assigned to the faculty
const getAllStudents = async (req, res) => {
  try {
    // First, get all courses assigned to this faculty
    const courses = await Course.find({ facultyId: req.user._id }).select('_id');
    
    if (!courses || courses.length === 0) {
      return res.json([]);
    }
    
    // Extract course IDs
    const courseIds = courses.map(course => course._id);
    
    // Find all enrollments for these courses
    const enrollments = await Enrollment.find({
      courseId: { $in: courseIds }
    }).populate('studentId', 'name email department');
    
    // Extract unique students from enrollments
    const uniqueStudentsMap = new Map();
    
    enrollments.forEach(enrollment => {
      const student = enrollment.studentId;
      if (student && !uniqueStudentsMap.has(student._id.toString())) {
        uniqueStudentsMap.set(student._id.toString(), {
          ...student._doc,
          enrollmentId: enrollment._id,
          courseId: enrollment.courseId
        });
      }
    });
    
    const uniqueStudents = Array.from(uniqueStudentsMap.values());
    res.json(uniqueStudents);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Export all other functions (except already exported named ones)
export {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getEnrolledStudents,
  assignGrade,
  getMyCourses,
  getCourseDetails,
  getCourseStudents,
  updateGrade,
  getAllStudents
};

// CommonJS fallback
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getFacultyProfile,
    updateFacultyProfile,
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
    getEnrolledStudents,
    assignGrade,
    getMyCourses,
    getCourseDetails,
    getCourseStudents,
    updateGrade,
    getAllStudents
  };
}
