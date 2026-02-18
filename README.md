# Boot-41-Frontend (React + Vite)

A modern, full-featured ecommerce frontend platform built with React, TypeScript, and Vite. This application provides a complete shopping experience with product browsing, cart management, checkout, and user authentication.

React 19 + Vite + Tailwind 4 frontend with TanStack Query and a type-safe API client generated from the backend OpenAPI spec.

## Layout

- `client/` – React/Vite/Tailwind SPA, tests, ESLint, Playwright
- `client/src/api-sdk/` – Auto-generated API SDK (regenerate with `pnpm run openapi-ts`)

## Local development

```bash
cd client
pnpm install
pnpm run dev   # http://localhost:5173
```

The app calls the ecommerce API. To use a local backend, set the OpenAPI spec URL in `client/openapi-ts.config.ts` and run `pnpm run openapi-ts` after schema changes.

If the app is hosted under a subpath (e.g., `/test`), set `VITE_BASENAME` when running or building:
```bash
VITE_BASENAME=/test pnpm run dev
VITE_BASENAME=/test pnpm run build
```

## Auth

- Register: `POST /auth/register` with JSON `{ "email", "password", "full_name" }`
- Login: `POST /auth/login` with JSON `{ "email", "password" }`; returns a JWT
- Protected routes (cart, checkout, profile): send `Authorization: Bearer <token>`
- The generated SDK in `client/src/api-sdk` exposes `register`, `login`, and typed client options for auth

## Code Quality

This project uses ESLint and Prettier for code quality and consistency. Pre-commit hooks are configured with Husky and lint-staged to automatically format and lint staged files before commits.

### Formatting Code

Format all files:
bash
pnpm format

Format and fix linting issues:
bash
pnpm fix

## Testing

Run end-to-end tests:
bash
pnpm test:e2e

Run tests with UI mode:
bash
pnpm test:e2e:ui
