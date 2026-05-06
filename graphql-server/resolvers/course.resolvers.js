// graphql-server/resolvers/course.resolvers.js
import CourseModel from '../models/course.server.model.js';
import StudentModel from '../models/student.server.model.js';
import { requireAuth } from '../utils/auth.js';
import { courseInputSchema, courseUpdateSchema } from '../validation/course.validation.js';

export const courseResolvers = {
  Query: {
    // List all courses
    courses: async () => {
      return await CourseModel.find().sort({ courseCode: 1, semester: 1, section: 1 });
    },

    // List all students taking a given course
    studentsByCourse: async (_, { courseId }, { user }) => {
      requireAuth(user);
      return await StudentModel.find({ courses: courseId });
    },
  },
  Mutation: {
    // Enroll in an existing course ONLY
    addCourseToMe: async (_, { course }, { user, loaders }) => {
      const studentId = requireAuth(user);
      const validated = courseInputSchema.parse(course);

      // Find existing course offering by (courseCode + semester + section)
      const targetCourse = await CourseModel.findOne({
        courseCode: validated.courseCode,
        semester: validated.semester,
        section: validated.section,
      });

      if (!targetCourse) {
        throw new Error("Course not found. Please select an existing course.");
      }

      const student = await StudentModel.findById(studentId);
      if (!student) throw new Error("Student not found");

      // Load all current courses for this student to check constraints
      const currentCourses = await loaders.course.loadMany(student.courses);

      // Constraint 1: Already enrolled in THIS specific section
      const alreadyInThisSection = currentCourses.some(
        (c) => c._id.toString() === targetCourse._id.toString()
      );
      if (alreadyInThisSection) {
        throw new Error("Already enrolled in this section");
      }

      // Constraint 2: Already enrolled in ANOTHER section of the SAME course in THIS semester
      const alreadyInDifferentSection = currentCourses.some(
        (c) => 
          c.courseCode === targetCourse.courseCode && 
          c.semester === targetCourse.semester
      );
      if (alreadyInDifferentSection) {
        throw new Error(`You are already registered for ${targetCourse.courseCode} in ${targetCourse.semester}. You can only take one section of a course per semester.`);
      }

      student.courses.push(targetCourse._id);
      await student.save();

      return student;
    },

    updateMyCourse: async (_, { courseId, updates }, { user }) => {
      const studentId = requireAuth(user);
      const validated = courseUpdateSchema.parse(updates);

      // Load the student and all their courses
      const student = await StudentModel.findById(studentId);
      if (!student) {
        throw new Error("Student not found");
      }

      // Find the current course this student is enrolled in
      const currentCourse = await CourseModel.findById(courseId);
      if (!currentCourse || !student.courses.includes(courseId)) {
        throw new Error("You are not enrolled in this course");
      }

      // Find the target course with same code & semester but new section
      const targetCourse = await CourseModel.findOne({
        courseCode: currentCourse.courseCode,
        semester: currentCourse.semester,
        section: validated.section,
      });

      if (!targetCourse) {
        throw new Error(
          `No course found for section ${validated.section} in ${currentCourse.courseCode} (${currentCourse.semester})`
        );
      }

      // Make sure the student is not already enrolled in that target course
      const alreadyEnrolled = student.courses.some(
        (c) => c.toString() === targetCourse._id.toString()
      );
      if (alreadyEnrolled) {
        throw new Error("You are already enrolled in that section");
      }

      // Replace the course reference in student's courses array
      student.courses = student.courses.map((c) =>
        c.toString() === courseId
          ? targetCourse._id
          : c
      );

      await student.save();
      return student;
    },

    dropMyCourse: async (_, { courseId }, { user }) => {
      const studentId = requireAuth(user);

      const student = await StudentModel.findById(studentId);
      if (!student) throw new Error("Student not found");

      student.courses = student.courses.filter(
        (id) => id.toString() !== courseId
      );
      await student.save();

      return student;
    },
  },
};
