// graphql-server/loaders/courseLoader.js
import DataLoader from 'dataloader';
import CourseModel from '../models/course.server.model.js';

export const batchCourses = async (courseIds) => {
  const courses = await CourseModel.find({ _id: { $in: courseIds } });
  
  // Map back to the original order of IDs
  const courseMap = {};
  courses.forEach(course => {
    courseMap[course.id] = course;
  });
  
  return courseIds.map(id => courseMap[id] || null);
};

export const createCourseLoader = () => new DataLoader(batchCourses);
