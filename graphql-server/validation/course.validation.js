// graphql-server/validation/course.validation.js
import { z } from 'zod';

export const courseInputSchema = z.object({
  courseCode: z.string().min(2, "Course code must be at least 2 characters").trim().toUpperCase(),
  courseName: z.string().min(1, "Course name is required").trim(),
  section: z.string().min(1, "Section is required").trim(),
  semester: z.string().min(1, "Semester is required").trim(),
});

export const courseUpdateSchema = z.object({
  section: z.string().min(1, "Section is required").trim(),
});
