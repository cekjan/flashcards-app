## Overview

This repository contains a full-stack flashcards learning web application built with React, Vite, Tailwind CSS, and an Express REST backend. It enables students and instructors to register and sign in with role-based access, manage flashcard decks and cards, run interactive study sessions with score tracking, and verify core flows through automated unit, integration, and end-to-end tests.

## Key Features & Architecture

- **Frontend SPA & Routing:** Built with React, React Router (`src/App.jsx`), and Tailwind CSS, separating public views (`Home`, `Login`, `Register`) from role-protected pages (`DataList`, `DataDetail`, `MyDecks`, `Profile`, `Admin`) via `ProtectedRoute`.
- **Authentication & Role Management (`AuthContext`):** Supports student and administrator/instructor login and registration backed by `localStorage` session persistence, `yup` form validation, and admin access key verification.
- **Interactive Study Sessions (`DataDetail` & `MyDecks`):** Allows users to browse and search decks, create personal decks and cards, flip flashcards, track correct answers, save study sessions, and rate deck difficulty.
- **Express JSON Backend (`backend/server.js`):** Provides RESTful CRUD and query-filtered endpoints (`users`, `decks`, `cards`, `sessions`) backed by `db.json` (and an isolated `db.test.json` when running under `NODE_ENV=test`).
- **Automated Testing:** Includes frontend component tests (`Login.test.jsx`, `Register.test.jsx`), backend unit and Supertest integration tests (`utils.test.js`, `integration.test.js`) with Vitest, and Playwright E2E tests (`e2e/auth-and-learn.spec.js`).
