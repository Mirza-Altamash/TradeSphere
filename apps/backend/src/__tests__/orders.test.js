const request = require('supertest');
const app = require('../app');
const { connectDB, closeDB, clearDB } = require('./setup');
const User = require('../modules/auth/user.model');

process.env.JWT_SECRET = 'test_secret_for_jwt_only';
process.env.NODE_ENV = 'test';

let validToken;
let testUser;

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await closeDB();
});

beforeEach(async () => {
  await clearDB();
  const testUser = { email: 'order@test.com', username: 'ordertest', password: 'password123' };
  const res = await request(app).post('/auth/signup').send(testUser);
  if (!res.body.data) console.log("SIGNUP ERROR:", res.body);
  validToken = res.body.data.accessToken;
});

describe('Orders API', () => {
  const validOrder = {
    name: 'INFY',
    qty: 10,
    price: 1500,
    mode: 'BUY'
  };

  describe('POST /newOrder', () => {
    it('should create an order when authenticated', async () => {
      const res = await request(app)
        .post('/newOrder')
        .set('Authorization', `Bearer ${validToken}`)
        .send(validOrder);

      expect(res.statusCode).toBe(201);
      expect(res.body.status).toBe('success');
      expect(res.body.data.name).toBe(validOrder.name);
    });

    it('should reject when unauthenticated', async () => {
      const res = await request(app)
        .post('/newOrder')
        .send(validOrder);

      expect(res.statusCode).toBe(401);
      expect(res.body.status).toBe('fail');
    });

    it('should fail with invalid payload (zod validation)', async () => {
      const res = await request(app)
        .post('/newOrder')
        .set('Authorization', `Bearer ${validToken}`)
        .send({ name: 'INFY' }); // Missing qty, price, mode

      expect(res.statusCode).toBe(400);
      expect(res.body.status).toBe('fail');
      expect(res.body.message).toContain('Validation Error');
    });
  });

  describe('GET /allOrders', () => {
    it('should return user specific orders', async () => {
      await request(app).post('/newOrder').set('Authorization', `Bearer ${validToken}`).send(validOrder);
      
      const res = await request(app)
        .get('/allOrders')
        .set('Authorization', `Bearer ${validToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toBeInstanceOf(Array);
      expect(res.body.length).toBe(1);
      expect(res.body[0].name).toBe(validOrder.name);
    });
  });
});
