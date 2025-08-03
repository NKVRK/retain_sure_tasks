import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRATION = '1h';  // Token expiration time

// Function to generate JWT token
export const generateToken = (user) => {
  return jwt.sign({email: user.email,id:user.id}, JWT_SECRET, {
    expiresIn: JWT_EXPIRATION,
  });
};

// Function to verify JWT token
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};
