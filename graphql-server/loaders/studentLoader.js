// graphql-server/loaders/studentLoader.js
import DataLoader from 'dataloader';
import StudentModel from '../models/student.server.model.js';

export const batchStudentsByCourse = async (courseIds) => {
  // Find all students enrolled in any of these courses
  const students = await StudentModel.find({ courses: { $in: courseIds } });
  
  // Map students to each course ID
  return courseIds.map(courseId => 
    students.filter(student => 
      student.courses.some(id => id.toString() === courseId.toString())
    )
  );
};

export const createStudentLoader = () => new DataLoader(batchStudentsByCourse);
