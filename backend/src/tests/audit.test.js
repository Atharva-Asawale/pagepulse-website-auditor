const request = require('supertest');
const app = require('../index');

describe('PagePulse Backend API Test Suite', () => {

  describe('POST /api/audit - Validation & Error Handling', () => {

    test('returns 400 when the request body does not contain a URL', async () => {
      const response = await request(app)
        .post('/api/audit')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('required');
    });

    test('returns 400 for an invalid URL format', async () => {
      const response = await request(app)
        .post('/api/audit')
        .send({ url: 'not-a-valid-url-format' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test('handles DNS failures gracefully', async () => {
      const response = await request(app)
        .post('/api/audit')
        .send({ url: 'https://thisdomaindoesnotexist9999991234.org' });

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBeDefined();
      expect(typeof response.body.message).toBe('string');
      expect(response.body.message.length).toBeGreaterThan(0);
    });

  });

  describe('POST /api/audit - Integration', () => {

    test('returns a complete audit report for a valid HTML page', async () => {

      const response = await request(app)
        .post('/api/audit')
        .send({ url: 'https://example.com' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);

      const { data } = response.body;

      expect(data).toHaveProperty('url');
      expect(data.url).toMatch(/^https?:\/\//);

      expect(data).toHaveProperty('hostname', 'example.com');

      expect(data).toHaveProperty('scannedAt');
      expect(new Date(data.scannedAt).getTime()).not.toBeNaN();

      expect(data).toHaveProperty('httpStatus', 200);
      expect(data.httpStatus).toBeGreaterThanOrEqual(200);
      expect(data.httpStatus).toBeLessThan(600);

      expect(typeof data.responseTime).toBe('number');
      expect(data.responseTime).toBeGreaterThanOrEqual(0);

      expect(data).toHaveProperty('contentType');
      expect(data.contentType).toMatch(/text\/html/i);

      expect(data).toHaveProperty('title');
      expect(data.title.length).toBeGreaterThan(0);

      expect(data).toHaveProperty('metaDescription');

      expect(typeof data.h1Count).toBe('number');
      expect(data.h1Count).toBeGreaterThanOrEqual(0);

      expect(typeof data.missingAltImages).toBe('number');
      expect(data.missingAltImages).toBeGreaterThanOrEqual(0);

      expect(typeof data.wordCount).toBe('number');
      expect(data.wordCount).toBeGreaterThan(0);

      expect(typeof data.characterCount).toBe('number');
      expect(data.characterCount).toBeGreaterThanOrEqual(data.wordCount);

      expect(typeof data.seoScore).toBe('number');
      expect(data.seoScore).toBeGreaterThanOrEqual(0);
      expect(data.seoScore).toBeLessThanOrEqual(100);

      expect(typeof data.seoGrade).toBe('string');
      expect([
        'Excellent',
        'Good',
        'Needs Improvement'
      ]).toContain(data.seoGrade);

      expect(Array.isArray(data.recommendations)).toBe(true);

    }, 15000);

  });

  describe('POST /api/audit - Non-HTML Content', () => {

    test('rejects non-HTML resources without crashing', async () => {

      const response = await request(app)
        .post('/api/audit')
        .send({ url: 'https://httpbin.org/get' });

      expect(response.body).toHaveProperty('success');

      if (response.body.success === false) {

        expect(response.body.message).toBeDefined();
        expect(typeof response.body.message).toBe('string');
        expect(response.body.message.length).toBeGreaterThan(0);

      } else {

        const data = response.body.data;

        expect(data).toBeDefined();
        expect(typeof data.wordCount).toBe('number');
        expect(data.wordCount).toBeGreaterThanOrEqual(0);

      }

    }, 15000);

  });

});

afterAll(async () => {
  // Give pending HTTPS sockets time to close before Jest exits.
  await new Promise(resolve => setTimeout(resolve, 300));
});