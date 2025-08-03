import request from 'supertest';
import app from '../src/app';
import { save, get, urlMapping } from '../src/models/urlModel.js';  // Importing necessary functions
import { generateShortCode } from '../src/services/urlService.js';  // Assuming this is part of the services

describe('URL Shortener Service', () => {
    let shortCode;

    it('should shorten a valid URL', async () => {
        const response = await request(app).post('/api/shorten').send({ longUrl: 'https://www.example.com' });
        expect(response.status).toBe(200);
        expect(response.body.shortCode).toBeDefined();
        shortCode = response.body.shortCode;
    });

    it('should redirect to original URL', async () => {
        const response = await request(app).get(`/${shortCode}`);
        expect(response.status).toBe(302);  // Redirect status code
        expect(response.headers.location).toBe('https://www.example.com');  // Ensure the redirect URL is correct
    });

    it('should return 404 for non-existent short code', async () => {
        const response = await request(app).get('/nonexistent');
        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Short URL not found');
    });

    it('should get analytics for a short URL', async () => {
        const shortCode = generateShortCode();  // Generate a short code
        await save(shortCode, 'https://www.example.com');  // Save the URL mapping
        const response = await request(app).get(`/api/stats/${shortCode}`);
        expect(response.status).toBe(200);
        expect(response.body.clickCount).toBe(0);
        expect(response.body.originalUrl).toBe('https://www.example.com');
    });

    it('should increment click count when URL is redirected', async () => {
        const shortCode = generateShortCode();  // Generate a short code
        await save(shortCode, 'https://www.example.com');  // Save the URL mapping
        await request(app).get(`/${shortCode}`);  // Simulate a redirect
        const analytics = await request(app).get(`/api/stats/${shortCode}`);  // Get the analytics
        expect(analytics.body.clickCount).toBe(1);  // Ensure click count is incremented
    });

    it('should return 400 for invalid URL format', async () => {
        const response = await request(app).post('/api/shorten').send({ longUrl: 'invalid-url' });
        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid URL format');
    });

    it('should handle multiple concurrent requests for shortening URLs', async () => {
        const responses = await Promise.all([
            request(app).post('/api/shorten').send({ longUrl: 'https://www.example1.com' }),
            request(app).post('/api/shorten').send({ longUrl: 'https://www.example2.com' }),
            request(app).post('/api/shorten').send({ longUrl: 'https://www.example3.com' })
        ]);

        // Ensure each response has a unique short code
        expect(responses[0].body.shortCode).not.toBe(responses[1].body.shortCode);
        expect(responses[0].body.shortCode).not.toBe(responses[2].body.shortCode);
        expect(responses[1].body.shortCode).not.toBe(responses[2].body.shortCode);
    });

});
