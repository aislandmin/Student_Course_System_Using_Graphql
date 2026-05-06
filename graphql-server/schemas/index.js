// graphql-server/schemas/index.js
import { studentTypeDefs } from './student.schema.js';
import { courseTypeDefs } from './course.schema.js';

const baseTypeDefs = `#graphql
  type Query {
    _: Boolean
  }
  type Mutation {
    _: Boolean
  }
`;

export default [baseTypeDefs, studentTypeDefs, courseTypeDefs];
