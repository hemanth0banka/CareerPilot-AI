const express = require('express');
const request = require('supertest');
jest.mock('jsonwebtoken', () => ({ verify: jest.fn() }));
const jwt = require('jsonwebtoken');
const { protect } = require('../src/middleware/auth.middleware');

const app = express();
app.get('/protected', protect, (req, res) => res.json({ user: req.user }));

describe('protect middleware', () => {
  beforeEach(() => { process.env.JWT_SECRET = 'test-secret'; jest.clearAllMocks(); });

  test('rejects a missing bearer token', async () => {
    const response = await request(app).get('/protected');
    expect(response.status).toBe(401);
  });

  test('rejects an invalid token', async () => {
    jwt.verify.mockImplementation(() => { throw new Error('invalid'); });
    const response = await request(app).get('/protected').set('Authorization', 'Bearer bad');
    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid token');
  });

  test('accepts a valid token and attaches the decoded user', async () => {
    jwt.verify.mockReturnValue({ id: 'user-1', role: 'candidate' });
    const response = await request(app).get('/protected').set('Authorization', 'Bearer good');
    expect(response.status).toBe(200);
    expect(response.body.user).toEqual({ id: 'user-1', role: 'candidate' });
  });
});
