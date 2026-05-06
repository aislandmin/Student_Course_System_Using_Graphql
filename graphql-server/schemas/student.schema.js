// graphql-server/schemas/student.schema.js

export const studentTypeDefs = `#graphql
  type Student {
    id: ID!
    studentNumber: String!
    firstName: String!
    lastName: String!
    address: String
    city: String
    phoneNumber: String
    email: String!
    program: String
    courses: [Course!]
  }

  input SignupInput {
    studentNumber: String!
    password: String!
    firstName: String!
    lastName: String!
    address: String
    city: String
    phoneNumber: String
    email: String!
    program: String
  }

  input LoginInput {
    studentNumber: String!
    password: String!
  }

  extend type Query {
    students: [Student!]
    me: Student
    isLoggedIn: Boolean!
  }

  extend type Mutation {
    signup(input: SignupInput!): Student
    login(input: LoginInput!): Boolean!
    logout: Boolean!
  }
`;
