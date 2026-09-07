import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Register from '../pages/Register';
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
        register: vi.fn().mockResolvedValue(true)
    })
}));

describe('Register Komponenta (Frontend)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('treba da uspešno renderuje formu za registraciju', () => {
        render(
            <MemoryRouter>
                <Register />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { name: /registracija/i })).toBeInTheDocument();

        expect(screen.getByText('Ime i Prezime')).toBeInTheDocument();
        expect(screen.getByText('Korisničko Ime')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('email@primer.com')).toBeInTheDocument();

        expect(screen.getByRole('button', { name: /napravi nalog/i })).toBeInTheDocument();
    });

    it('treba da prikaže greške validacije ukoliko se pošalje prazna forma', async () => {
        render(
            <MemoryRouter>
                <Register />
            </MemoryRouter>
        );

        const submitBtn = screen.getByRole('button', { name: /napravi nalog/i });
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(screen.getByText('Ime i prezime je obavezno polje')).toBeInTheDocument();
            expect(screen.getByText('Korisničko ime je obavezno polje')).toBeInTheDocument();
            expect(screen.getByText('Email adresa je obavezno polje')).toBeInTheDocument();
            expect(screen.getByText('Lozinka mora imati najmanje 8 karaktera')).toBeInTheDocument();
            expect(screen.getByText('Morate prihvatiti uslove korišćenja')).toBeInTheDocument();
        });
    });
});
