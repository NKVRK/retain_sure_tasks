import request from 'supertest';
import app from '../server'; // Your Express app
import { generateToken } from '../utils/jwtHelper'; // Assuming you have a helper to generate tokens

const testUser = {
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
};

let token; // Variable to store the JWT token

describe('User Management System Tests', () => {
  let token;

  // Test for User Login (Valid credentials)
  it('should login with valid credentials and return JWT token', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: testUser.email, password: testUser.password });
    token = response.body.token;
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Login successful');
    expect(response.body.token).toBeDefined();
  });

  // Test for User Login (Invalid credentials)
  it('should return error for invalid login', async () => {
    const response = await request(app)
      .post('/login')
      .send({ email: testUser.email, password: 'wrongpassword' });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid email or password');
  });

  // Test to exclude password in response
  it('should return users without passwords', async () => {
    const response = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${token}`);  // Pass the token in the Authorization header

    expect(response.status).toBe(200);
    expect(response.body.users[0]).not.toHaveProperty('password');
  });

  // Test for JWT Authentication on Protected Route
  it('should access protected route with valid JWT token', async () => {
    const response = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${token}`);  // Pass token in the header

    expect(response.status).toBe(200);
  });

  it('should return 403 error for invalid token', async () => {
    const response = await request(app)
      .get('/users')
      .set('Authorization', 'Bearer invalidtoken');  // Pass an invalid token

    expect(response.status).toBe(403);
    expect(response.body.message).toBe('Invalid or expired token');
  });
});
