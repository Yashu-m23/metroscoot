// Atomic Design Structure
// Atoms: Basic, indivisible components (Button, Input, etc.)
export * from './atoms';

// Molecules: Combinations of atoms (Form groups, Card headers, etc.)
export * from './molecules';

// Organisms: Complex combinations of molecules and atoms (Forms, Modals, etc.)
export * from './organisms';

// Note: shadcn primitives live in `src/design-system/ui/*.tsx`
// Import them directly to avoid name collisions with existing atoms.
