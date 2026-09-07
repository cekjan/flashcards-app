import { describe, it, expect } from 'vitest';
import { generateId, filterData, paginateData, calculateScore } from '../utils.js';

describe('Backend Utils - Unit Testovi', () => {
    describe('generateId', () => {
        it('treba da vrati string dužine 4 karaktera', () => {
            const id = generateId();
            expect(typeof id).toBe('string');
            expect(id.length).toBe(4);
        });

        it('treba da vrati nasumične vrednosti', () => {
            const id1 = generateId();
            const id2 = generateId();
            expect(id1).not.toBe(id2);
        });
    });

    describe('filterData', () => {
        const mockData = [
            { id: 1, role: 'student', age: 20 },
            { id: 2, role: 'nastavnik', age: 40 },
            { id: 3, role: 'student', age: 22 }
        ];

        it('treba da vrati ceo niz ako queryParams nije prosleđen ili je prazan', () => {
            const result1 = filterData(mockData, null);
            const result2 = filterData(mockData, {});
            
            expect(result1.length).toBe(3);
            expect(result2.length).toBe(3);
            expect(result1).toEqual(mockData);
        });

        it('treba da filtrira niz prema jednom parametru', () => {
            const result = filterData(mockData, { role: 'student' });
            
            expect(result.length).toBe(2);
            expect(result[0].id).toBe(1);
            expect(result[1].id).toBe(3);
        });

        it('treba da podržava filtriranje brojeva kroz stringove', () => {
            const result = filterData(mockData, { id: "2" });
            
            expect(result.length).toBe(1);
            expect(result[0].role).toBe('nastavnik');
        });

        it('treba da filtrira niz prema više parametara istovremeno', () => {
            const result = filterData(mockData, { role: 'student', age: "22" });
            
            expect(result.length).toBe(1);
            expect(result[0].id).toBe(3);
        });

        it('treba da vrati prazan niz ako nema poklapanja', () => {
            const result = filterData(mockData, { role: 'admin' });
            expect(result.length).toBe(0);
        });
    });

    describe('paginateData', () => {
        const mockArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

        it('treba da ispravno podeli niz (prva stranica)', () => {
            const result = paginateData(mockArray, 1, 5);
            expect(result.length).toBe(5);
            expect(result).toEqual([1, 2, 3, 4, 5]);
        });

        it('treba da vrati ostatak niza (poslednja stranica)', () => {
            const result = paginateData(mockArray, 3, 5);
            expect(result.length).toBe(2);
            expect(result).toEqual([11, 12]);
        });

        it('treba da vrati prazan niz ako su podaci nepostojeći', () => {
            const result = paginateData(null, 1, 5);
            expect(result).toEqual([]);
        });
    });

    describe('calculateScore', () => {
        it('treba da vrati tacan procenat zaokružen na 2 decimale', () => {
            const result = calculateScore(7, 10);
            expect(result).toBe(70.00);
        });

        it('treba da vrati 0 ako je ukupan broj pitanja 0 ili manje od 0', () => {
            expect(calculateScore(0, 0)).toBe(0);
            expect(calculateScore(5, -1)).toBe(0);
        });
    });
});
