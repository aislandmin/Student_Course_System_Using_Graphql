import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
// import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';

import mongoose from './config/mongoose.js';
import typeDefs from './schemas/index.js';
import resolvers from './resolvers/index.js';
import { createCourseLoader } from './loaders/courseLoader.js';
import { createStudentLoader } from './loaders/studentLoader.js';
import { ZodError } from 'zod';

import config from "./config/config.js";
const JWT_SECRET = config.jwtSecret;

// Set the 'NODE_ENV' variable programmatically
const environment = process.env.NODE_ENV || 'development';
console.log(`Running in ${environment} mode`);

// Initialize Mongoose
mongoose();

// Initialize Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (formattedError, error) => {
    // Check if the original error is a Zod validation error
    if (error.originalError instanceof ZodError) {
      const message = error.originalError.issues
        .map((issue) => issue.message)
        .join(", ");
      return {
        ...formattedError,
        message,
      };
    }
    return formattedError;
  },
});

// Start the Apollo Server
await server.start();

// Initialize Express
const app = express();

// Middleware to parse cookies
app.use(cookieParser());

// CORS configuration
const corsOptions = {
  origin: 'http://localhost:5173', // React app's origin
  credentials: true,              // Allow credentials (cookies, authorization headers, etc.)
};
app.use(cors(corsOptions));

// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// JWT authentication middleware
app.use((req, res, next) => {
  const token = req.cookies?.token;
  console.log("Incoming token cookie:", token);

  if (token) {
    try {
      const user = jwt.verify(token, JWT_SECRET);
      console.log("Decoded JWT user:", user);
      req.user = user;
    } catch (err) {
      console.error('JWT verification failed:', err.message);
      req.user = null;
    }
  }

  next();
});

// Apply Apollo Server middleware to Express
app.use(
  '/graphql',
  expressMiddleware(server, {
    context: async ({ req, res }) => ({
      req,
      res,
      user: req.user,
      loaders: {
        course: createCourseLoader(),
        student: createStudentLoader(),
      },
    }),
  })
);

// Start the server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`Server ready at http://localhost:${PORT}/graphql`);
});
