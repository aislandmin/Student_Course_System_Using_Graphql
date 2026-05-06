// graphql-server/resolvers/index.js
import studentResolvers from './student.resolvers.js';
import { courseResolvers } from './course.resolvers.js';

const resolvers = {
  Query: {
    ...studentResolvers.Query,
    ...courseResolvers.Query,
  },
  Mutation: {
    ...studentResolvers.Mutation,
    ...courseResolvers.Mutation,
  },
  Student: {
    courses: (student, _, { loaders }) => {
      return loaders.course.loadMany(student.courses);
    },
  },
  Course: {
    students: (course, _, { loaders }) => {
      return loaders.student.load(course.id);
    },
  },
};

export default resolvers;
