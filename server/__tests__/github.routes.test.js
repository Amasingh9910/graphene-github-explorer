const request = require('supertest');
const app = require('../index');
const cache = require('../cache');

beforeEach(() => cache.clear());

afterAll(() => cache.clear());

describe('GET /health', () => {
  it('returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/user/:username', () => {
  it('returns 404 for a username that does not exist', async () => {
    // use a username that realistically will never exist
    const res = await request(app).get('/api/user/zzz-this-user-does-not-exist-999xyz');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  }, 10000);
});
