const request = require('supertest');
const app = require('../app');
const { connectDB, closeDB, clearDB } = require('./setup');
const User = require('../modules/auth/user.model');

// Make sure to define JWT_SECRET for tests
process.env.JWT_SECRET = 'test_secret_for_jwt_only';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';
process.env.NODE_ENV = 'test';

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await closeDB();
});

afterEach(async () => {
  await clearDB();
});

describe('Auth API', () => {
  const testUser = {
    email: 'test@example.com',
    username: 'testuser',
    password: 'password123'
  };

  describe('POST /auth/signup', () => {
    it('should successfully create a new user', async () => {
      const res = await request(app)
        .post('/auth/signup')
        .send(testUser);

      expect(res.statusCode).toBe(201);
      expect(res.body.status).toBe('success');
      expect(res.body.data.user.email).toBe(testUser.email);
      expect(res.headers['set-cookie']).toBeDefined(); // should set refresh token cookie
    });

    it('should fail if email already exists', async () => {
      await request(app).post('/auth/signup').send(testUser);
      const res = await request(app).post('/auth/signup').send(testUser);

      expect(res.statusCode).toBe(400);
      expect(res.body.status).toBe('fail');
    });

    it('should fail with invalid payload (zod validation)', async () => {
      const res = await request(app)
        .post('/auth/signup')
        .send({ email: 'not-an-email', password: '12' });

      expect(res.statusCode).toBe(400);
      expect(res.body.status).toBe('fail');
      expect(res.body.message).toContain('Validation Error');
    });
  });

  describe('POST /auth/login', () => {
    beforeEach(async () => {
      await request(app).post('/auth/signup').send(testUser);
    });

    it('should login successfully and return tokens', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({ email: testUser.email, password: testUser.password });

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('success');
      expect(res.body.data.accessToken).toBeDefined();
      expect(res.headers['set-cookie']).toBeDefined();
    });

    it('should fail with incorrect password', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({ email: testUser.email, password: 'wrongpassword' });

      expect(res.statusCode).toBe(401);
      expect(res.body.status).toBe('fail');
    });
  });

  describe('POST /auth/refresh', () => {
    it('should refresh token using valid refresh cookie', async () => {
      // 1. Signup to get cookies
      const signupRes = await request(app).post('/auth/signup').send(testUser);
      const cookies = signupRes.headers['set-cookie'];

      // 2. Refresh
      const res = await request(app)
        .post('/auth/refresh')
        .set('Cookie', cookies);

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('success');
      expect(res.body.data.accessToken).toBeDefined();
    });

    it('should fail if refresh cookie is missing', async () => {
      const res = await request(app).post('/auth/refresh');
      expect(res.statusCode).toBe(401);
    });
  });

  describe('POST /auth/logout', () => {
    it('should clear refresh cookie on logout', async () => {
      const res = await request(app).post('/auth/logout');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('success');
      expect(res.headers['set-cookie'][0]).toContain('refreshToken=;');
    });
  });

  describe('GET /auth/me (Protected)', () => {
    it('should return user info if valid token provided', async () => {
      const loginRes = await request(app).post('/auth/signup').send(testUser);
      const token = loginRes.body.data.accessToken;

      const res = await request(app)
        .get('/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('success');
      expect(res.body.data.user.email).toBe(testUser.email);
    });

    it('should reject if no token provided', async () => {
      const res = await request(app).get('/auth/me');
      expect(res.statusCode).toBe(401);
    });
  });
});
