import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

process.env.NODE_ENV = 'test';

import app from '../server.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEST_DB_FILE = path.join(__dirname, '..', '..', 'db.test.json');

const initialData = {
    users: [
        { id: "1", username: "testuser", role: "student" }
    ],
    decks: [
        { id: "100", nazivPredmeta: "Test Spil", authorId: "1" }
    ],
    cards: [
        { id: "200", deckId: "100", question: "Pitanje 1", answer: "Odgovor 1" }
    ],
    sessions: []
};

describe('API Integracioni Testovi', () => {
    beforeAll(() => {
        fs.writeFileSync(TEST_DB_FILE, JSON.stringify(initialData, null, 2));
    });

    afterAll(() => {
        if (fs.existsSync(TEST_DB_FILE)) {
            fs.unlinkSync(TEST_DB_FILE);
        }
    });

    describe('GET /users', () => {
        it('treba da vrati HTTP 200 i niz korisnika', async () => {
            const response = await request(app).get('/users');
            
            expect(response.status).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
            expect(response.body.length).toBe(1);
            expect(response.body[0].username).toBe('testuser');
        });
    });

    describe('GET /decks/:id', () => {
        it('treba da vrati tačan špil ako ID postoji', async () => {
            const response = await request(app).get('/decks/100');
            
            expect(response.status).toBe(200);
            expect(response.body.nazivPredmeta).toBe('Test Spil');
        });

        it('treba da vrati HTTP 404 ako ID ne postoji', async () => {
            const response = await request(app).get('/decks/999');
            
            expect(response.status).toBe(404);
            expect(response.body.error).toBeDefined();
        });
    });

    describe('POST /decks', () => {
        it('treba da kreira novi špil i vrati HTTP 201', async () => {
            const newDeck = { nazivPredmeta: "Novi Spil", authorId: "1" };
            
            const response = await request(app)
                .post('/decks')
                .send(newDeck)
                .set('Content-Type', 'application/json');
            
            expect(response.status).toBe(201);
            expect(response.body.nazivPredmeta).toBe('Novi Spil');
            expect(response.body.id).toBeDefined(); 
        });
    });

    describe('DELETE /cards/:id', () => {
        it('treba da obriše karticu i vrati HTTP 200', async () => {
            const response = await request(app).delete('/cards/200');
            
            expect(response.status).toBe(200);
            expect(response.body).toEqual({});
            
            const getResponse = await request(app).get('/cards/200');
            expect(getResponse.status).toBe(404);
        });
    });
});
