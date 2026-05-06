import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    courseCode: { type: String, required: true, trim: true, uppercase: true },
    courseName: { type: String, required: true, trim: true },
    section: { type: String, required: true, trim: true },
    semester: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const CourseModel = mongoose.model('Course', courseSchema);

export default CourseModel;
