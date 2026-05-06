// graphql-server/schemas/course.schema.js

export const courseTypeDefs = `#graphql
  type Course {
    id: ID!
    courseCode: String!
    courseName: String!
    section: String!
    semester: String!
    students: [Student!]
  }

  input CourseInput {
    courseCode: String!
    courseName: String!
    section: String!
    semester: String!
  }

  input CourseUpdateInput {
    section: String!
  }

  extend type Query {
    courses: [Course!]
    myCourses: [Course!]
    coursesByStudent(studentId: ID!): [Course!]
    studentsByCourse(courseId: ID!): [Student!]
  }

  extend type Mutation {
    addCourseToMe(course: CourseInput!): Student
    updateMyCourse(courseId: ID!, updates: CourseUpdateInput!): Student
    dropMyCourse(courseId: ID!): Student
  }
`;
