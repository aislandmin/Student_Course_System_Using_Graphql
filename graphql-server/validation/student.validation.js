// graphql-server/validation/student.validation.js
import { z } from 'zod';

export const signupSchema = z.object({
  studentNumber: z.string().min(3, "Student number must be at least 3 characters").trim(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required").trim(),
  lastName: z.string().min(1, "Last name is required").trim(),
  email: z.string().email("Invalid email format").trim().toLowerCase(),
  address: z.string().optional(),
  city: z.string().optional(),
  phoneNumber: z.string().optional(),
  program: z.string().optional(),
});

export const loginSchema = z.object({
  studentNumber: z.string().min(1, "Student number is required"),
  password: z.string().min(1, "Password is required"),
});
