import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Login from '../pages/Login';
import { MemoryRouter } from 'react-router-dom';


const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});


vi.mock('../context/AuthContext', () => ({
    useAuth: () => ({
        login: vi.fn().mockResolvedValue(true)
    })
}));

describe('Login Komponenta (Frontend)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('treba da uspešno renderuje formu za prijavu', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );


        expect(screen.getByRole('heading', { name: /prijavi se/i })).toBeInTheDocument();


        expect(screen.getByPlaceholderText('unesite email ili korisničko ime')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    });

    it('treba da prikaže greške validacije ukoliko se pošalje prazna forma', async () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );


        const submitBtn = screen.getByRole('button', { name: /prijavi se/i });
        fireEvent.click(submitBtn);


        await waitFor(() => {
            expect(screen.getByText('Korisničko ime ili email je obavezno polje')).toBeInTheDocument();
            expect(screen.getByText('Lozinka mora imati najmanje 8 karaktera')).toBeInTheDocument();
        });
    });

    it('treba da prikaže polje za admin ključ kada se klikne na Admin ulogu', () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );


        const adminBtn = screen.getByRole('button', { name: /^admin$/i });
        fireEvent.click(adminBtn);


        expect(screen.getByPlaceholderText('Unesite tajni ključ')).toBeInTheDocument();
    });
});
