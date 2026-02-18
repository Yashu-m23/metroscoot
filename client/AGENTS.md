# Agent Guide - Ecommerce Frontend Platform

This document provides context and guidelines for AI agents working on this React ecommerce frontend project.

## 📋 Project Overview

This is a modern ecommerce frontend platform built with React, TypeScript, and Vite. The application provides product browsing, cart management, checkout, and user authentication features.

## 🛠️ Tech Stack

- **React 19** - UI library with latest features
- **TypeScript 5.9** - Type safety and developer experience
- **Vite 7** - Build tool and dev server
- **TanStack Query 5** - Server state management and data fetching
- **React Router 7** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **ESLint 9** - Code linting with TypeScript support
- **Prettier 3** - Code formatting
- **Playwright** - End-to-end testing
- **Husky** - Git hooks
- **lint-staged** - Pre-commit linting

## 📁 Project Structure

The project follows a **feature-based architecture** with clear separation of concerns:

```
client/
├── src/
│   ├── api-sdk/              # Auto-generated API SDK (DO NOT EDIT)
│   │   ├── *.gen.ts          # Generated files - ignored by ESLint
│   │   └── client/           # API client implementation
│   ├── design-system/        # Reusable UI components (Atomic Design)
│   │   ├── tokens/           # Design tokens (colors, spacing, etc.)
│   │   └── ui/               # UI components
│   │       ├── atoms/        # Basic components (Button, Input, etc.)
│   │       ├── molecules/   # Composite components
│   │       └── organisms/   # Complex components
│   ├── features/             # Feature modules (feature-based architecture)
│   │   └── demo/            # Example feature structure
│   │       ├── components/  # Feature-specific presentational components
│   │       ├── containers/  # Feature-specific container components
│   │       ├── hooks/       # Feature-specific custom hooks
│   │       ├── types.ts     # Feature-specific types
│   │       └── index.ts     # Feature public API
│   ├── layouts/             # Page layout components
│   │   └── PageLayout.tsx   # Reusable page shell
│   ├── pages/               # Page components (route-level)
│   │   ├── Home.tsx
│   │   ├── Demo.tsx
│   │   └── Showcase.tsx
│   ├── providers/           # React context providers
│   │   ├── ThemeProvider.tsx
│   │   └── ReactQueryProvider.tsx
│   ├── routes/             # Route configuration
│   │   └── index.tsx
│   ├── App.tsx              # Root component
│   └── main.tsx             # Application entry point
├── tests/                   # E2E tests (Playwright)
└── public/                  # Static assets
```

## 🏗️ Architecture Patterns

### Feature-Based Architecture

Each feature is self-contained with its own:

- **Components** - Presentational UI components
- **Containers** - Components that manage state and business logic
- **Hooks** - Custom hooks for data fetching and state management
- **Types** - TypeScript interfaces and types
- **index.ts** - Public API exports

### Atomic Design System

The design system follows Atomic Design principles:

- **Atoms** - Basic, indivisible components (Button, Input, etc.)
- **Molecules** - Combinations of atoms (Form groups, Card headers)
- **Organisms** - Complex components (Headers, Forms, Product cards)

## 💻 Coding Conventions

### TypeScript

- Use TypeScript for all files (`.ts`, `.tsx`)
- Define interfaces for props and data structures
- Use type inference where appropriate
- Export types alongside components when needed

### Component Patterns

**Presentational Components:**

- Located in `components/` folders
- Receive data via props
- No business logic or state management
- Focus on UI rendering

**Container Components:**

- Located in `containers/` folders
- Manage state and business logic
- Connect hooks to presentational components
- Handle data fetching and mutations

### Custom Hooks

- Use TanStack Query for data fetching
- Hook naming: `use[Feature][Action]Query` or `use[Feature][Action]Mutation`
- Return consistent interface: `{ data, isLoading, error, refetch }`
- Transform API responses to match component expectations

### File Naming

- Components: `PascalCase.tsx` (e.g., `ProductsList.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useDemoProductsQuery.ts`)
- Types: `camelCase.ts` (e.g., `types.ts`)
- Utilities: `camelCase.ts`
- Always use `.tsx` for React components

### Imports

- Use path aliases: `@/` for `src/`
- Group imports: external → internal → relative
- Use named exports for components
- Use default exports sparingly (mainly for pages)

## 🎨 Styling Guidelines

### Tailwind CSS

- Use Tailwind utility classes for styling
- Follow design system tokens (defined in `design-system/tokens/`)
- Use semantic color tokens: `bg-background`, `text-text-primary`, etc.
- Prefer composition over custom CSS

## 🔌 API Integration

### Auto-Generated SDK

- API SDK is auto-generated from OpenAPI schema
- Files in `api-sdk/` ending with `.gen.ts` are auto-generated
- **DO NOT EDIT** auto-generated files
- Regenerate with: `pnpm run openapi-ts`
- Auto-generated files are ignored by ESLint

### Using the SDK

- Import functions from `@/api-sdk`
- Use query functions for GET requests
- Use mutation functions for POST/PUT/DELETE requests
- Handle responses and errors appropriately

## 🧪 Testing

- E2E tests in `tests/` directory using Playwright
- Test files: `*.spec.ts`
- Run tests: `pnpm test:e2e`
- UI mode: `pnpm test:e2e:ui`

## 🛡️ Code Quality

### ESLint

- Configuration: `eslint.config.js`
- Auto-generated files (`.gen.ts`) are ignored
- Run: `pnpm lint`
- Fix: `pnpm lint:fix`

### Prettier

- Configuration: `.prettierrc.json`
- Format: `pnpm format`
- Check: `pnpm format:check`
- Combined: `pnpm fix` (format + lint:fix)

### Pre-commit Hooks

- Husky + lint-staged configured
- Automatically formats and lints staged files
- Hook location: `.husky/pre-commit` (in parent directory)

## 🚀 Common Tasks

### Adding a New Feature

1. Create feature directory: `src/features/[feature-name]/`
2. Add structure:
   - `components/` - Presentational components
   - `containers/` - Container components
   - `hooks/` - Custom hooks
   - `types.ts` - Type definitions
   - `index.ts` - Public exports
3. Create hooks using TanStack Query
4. Create container to connect hooks to components
5. Export from feature `index.ts`

### Adding a New Page

1. Create page component in `src/pages/`
2. Use `PageLayout` for consistent structure
3. Add route in `src/routes/index.tsx`
4. Export from `src/pages/index.ts`

### Adding a New UI Component

1. Determine level (atom/molecule/organism)
2. Create in appropriate `design-system/ui/` directory
3. Use Tailwind utilities for styling
4. Export from appropriate `index.ts`
5. Add to main `design-system/ui/index.ts` if needed

### Creating a Custom Hook

1. Use TanStack Query for data fetching
2. Follow naming convention: `use[Feature][Action]Query` or `use[Feature][Action]Mutation`
3. Return consistent interface
4. Handle error states
5. Transform API responses if needed

## ⚠️ Important Notes

### Auto-Generated Files

- **NEVER edit** files ending with `.gen.ts`
- These are auto-generated from OpenAPI schema
- Regenerate with `pnpm run openapi-ts` if schema changes
- ESLint ignores these files automatically

### State Management

- Use **TanStack Query** for server state (API data)
- Use **React Context** for global UI state (theme, auth)
- Use **local state** (useState) for component-specific state
- Avoid prop drilling - use context or composition

### Routing

- Routes defined in `src/routes/index.tsx`
- Use React Router 7

### Git Hooks

- Pre-commit hook runs in parent directory (`.husky/pre-commit`)
- Changes directory to `client/` before running lint-staged
- Automatically formats and lints staged files

### Path Aliases

- `@/` maps to `src/`
- Configured in `tsconfig.json` and `vite.config.ts`
- Use for all internal imports

## 🔍 Quick Reference

- **Start dev server**: `pnpm dev`
- **Build**: `pnpm build`
- **Lint**: `pnpm lint`
- **Format**: `pnpm format`
- **Fix all**: `pnpm fix`
- **Test**: `pnpm test:e2e`
- **Generate API types**: `pnpm openapi-ts`

## 📚 Key Files to Know

- `src/routes/index.tsx` - Route configuration
- `src/App.tsx` - Root component
- `src/main.tsx` - Entry point
- `src/providers/` - Global providers (Theme, React Query)
- `src/layouts/PageLayout.tsx` - Reusable page shell
- `eslint.config.js` - ESLint configuration
- `.prettierrc.json` - Prettier configuration
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration

---

**Last Updated**: 2026
**Maintainer**: Development Team
