import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  grade: {
    type: String,
    enum: ['A', 'B', 'C', 'D', 'F', null],
    default: null,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Enrollment', enrollmentSchema);