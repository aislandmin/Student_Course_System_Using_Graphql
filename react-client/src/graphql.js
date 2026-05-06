// src/graphql.js
import { gql } from "@apollo/client";

// --- Auth ---
export const SIGNUP = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      id
      studentNumber
      firstName
      lastName
      email
      program
    }
  }
`;

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input)
  }
`;

export const LOGOUT = gql`
  mutation Logout {
    logout
  }
`;

export const IS_LOGGED_IN = gql`
  query IsLoggedIn {
    isLoggedIn
  }
`;

export const ME = gql`
  query Me {
    me {
      id
      studentNumber
      firstName
      lastName
      email
      program
      city
    }
  }
`;

// --- Students / Courses ---
export const STUDENTS = gql`
  query Students {
    students {
      id
      studentNumber
      firstName
      lastName
      email
      program
    }
  }
`;

export const COURSES = gql`
  query Courses {
    courses {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const MY_COURSES = gql`
  query MyCourses {
    myCourses {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

export const STUDENTS_BY_COURSE = gql`
  query StudentsByCourse($courseId: ID!) {
    studentsByCourse(courseId: $courseId) {
      id
      studentNumber
      firstName
      lastName
      email
      program
    }
  }
`;

export const COURSES_BY_STUDENT = gql`
  query CoursesByStudent($studentId: ID!) {
    coursesByStudent(studentId: $studentId) {
      id
      courseCode
      courseName
      section
      semester
    }
  }
`;

// --- Course Mutations ---
export const ADD_COURSE_TO_ME = gql`
  mutation AddCourseToMe($course: CourseInput!) {
    addCourseToMe(course: $course) {
      id
      courses {
        id
        courseCode
        courseName
        section
        semester
      }
    }
  }
`;

export const UPDATE_MY_COURSE = gql`
  mutation UpdateMyCourse($courseId: ID!, $updates: CourseUpdateInput!) {
    updateMyCourse(courseId: $courseId, updates: $updates) {
      id
      courses {
        id
        courseCode
        courseName
        section
        semester
      }
    }
  }
`;

export const DROP_MY_COURSE = gql`
  mutation DropMyCourse($courseId: ID!) {
    dropMyCourse(courseId: $courseId) {
      id
      courses {
        id
        courseCode
        courseName
        section
        semester
      }
    }
  }
`;