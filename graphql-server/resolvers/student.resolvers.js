// graphql-server/resolvers/student.resolvers.js
import jwt from 'jsonwebtoken';
import StudentModel from '../models/student.server.model.js';
import { requireAuth } from '../utils/auth.js';
import { signupSchema, loginSchema } from '../validation/student.validation.js';

import config from "../config/config.js";
const JWT_SECRET = config.jwtSecret;

const studentResolvers = {
  Query: {
    // List all students
    students: async () => {
      return await StudentModel.find();
    },

    // Return current logged-in student (or null if not logged in)
    me: async (_, __, { user }) => {
      if (!user?.id) return null;
      return await StudentModel.findById(user.id);
    },

    // True if JWT cookie is valid and decoded into user
    isLoggedIn: async (_, __, { user }) => {
      return !!user?.id;
    },

    // Courses for currently logged-in student
    myCourses: async (_, __, { user, loaders }) => {
      const studentId = requireAuth(user);
      const student = await StudentModel.findById(studentId);
      if (!student) return [];
      return loaders.course.loadMany(student.courses);
    },

    // Courses for a given studentId
    coursesByStudent: async (_, { studentId }, { user, loaders }) => {
      requireAuth(user);
      const student = await StudentModel.findById(studentId);
      if (!student) return [];
      return loaders.course.loadMany(student.courses);
    },
  },
  Mutation: {
    // Create a new student account
    signup: async (_, { input }) => {
      const validated = signupSchema.parse(input);

      // Check uniqueness
      const existingSN = await StudentModel.findOne({ studentNumber: validated.studentNumber });
      if (existingSN) throw new Error("Student number already exists");

      const existingEmail = await StudentModel.findOne({ email: validated.email });
      if (existingEmail) throw new Error("Email already exists");

      // Create student
      const created = await StudentModel.create({
        ...validated,
        courses: [],
      });

      return created;
    },

    // Login: set JWT in httpOnly cookie, return true/false
    login: async (_, { input }, { res }) => {
      const validated = loginSchema.parse(input);

      const student = await StudentModel.findOne({ studentNumber: validated.studentNumber });
      if (!student) {
        throw new Error("Invalid student number or password");
      }

      const ok = await student.comparePassword(validated.password);
      if (!ok) {
        throw new Error("Invalid student number or password");
      }

      const token = jwt.sign({ id: student.id }, JWT_SECRET, {
        expiresIn: "1h",
      });

      res.cookie("token", token, { httpOnly: true });

      return true;
    },

    // Logout: clear the cookie
    logout: async (_, __, { res }) => {
      res.clearCookie("token");
      return true;
    },
  },
};

export default studentResolvers;
