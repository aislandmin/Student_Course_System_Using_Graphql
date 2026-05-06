import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    studentNumber: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    city: { type: String, trim: true },
    phoneNumber: { type: String, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    program: { type: String, trim: true },
    // Use ref to allow a student document to make a reference to corresponding course document
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  },
  { timestamps: true }
);

studentSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

studentSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const StudentModel = mongoose.model('Student', studentSchema);

export default StudentModel;