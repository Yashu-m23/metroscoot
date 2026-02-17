# Design System

A comprehensive design system with CSS tokens and theme support for your React + Tailwind project.

## Structure

```
design-system/
├── tokens/           # CSS custom properties (CSS variables)
│   ├── colors.css
│   ├── typography.css
│   ├── spacing.css
│   ├── radius.css
│   ├── shadows.css
│   ├── breakpoints.css
│   ├── motion.css
│   ├── z-index.css
│   └── index.css
├── theme/            # Theme provider and theme configurations
│   ├── ThemeProvider.tsx
│   ├── themes/
│   │   ├── light.ts
│   │   └── dark.ts
│   └── index.ts
└── index.ts
```

## Usage

### 1. Setup Theme Provider

Wrap your app with the `ThemeProvider` in your main entry file:

```tsx
// main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './design-system';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultMode="system">
      <App />
    </ThemeProvider>
  </StrictMode>
);
```

### 2. Using Design Tokens in CSS

Design tokens use `[data-theme]` for colors and `:root` for other tokens:

```css
.my-component {
  /* Theme-aware colors (automatically switch with theme) */
  background-color: var(--primary);
  color: var(--text-primary);
  border-color: var(--border);

  /* Or use raw color palette */
  background-color: var(--color-primary-500);

  /* Spacing */
  padding: var(--spacing-4);
  margin: var(--spacing-2);

  /* Typography */
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);

  /* Border Radius */
  border-radius: var(--radius-lg);

  /* Shadows */
  box-shadow: var(--shadow-md);

  /* Motion */
  transition: var(--transition-all);
  animation-duration: var(--duration-300);
}
```

### 3. Using with Tailwind

You can extend Tailwind config to use your design tokens:

```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          // ... add other shades
          500: 'var(--color-primary-500)',
          // ... etc
        },
      },
      spacing: {
        // Override with your spacing tokens
        // This allows you to use class names like px-4, mt-8, etc.
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-base)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
    },
  },
  plugins: [],
};
```

### 4. Using Theme Context

Access and control the theme in your components:

```tsx
import { useTheme } from './design-system';

function ThemeToggle() {
  const { mode, setMode, toggleTheme } = useTheme();

  return (
    <div>
      <button onClick={toggleTheme}>
        Current theme: {mode}
      </button>

      {/* Or set specific mode */}
      <button onClick={() => setMode('dark')}>Dark</button>
      <button onClick={() => setMode('light')}>Light</button>
      <button onClick={() => setMode('system')}>System</button>
    </div>
  );
}
```

### 5. Theme-Aware Colors

Colors automatically switch based on the active theme using `[data-theme]`:

```css
.themed-component {
  /* These automatically change based on active theme */
  background: var(--background);
  color: var(--text-primary);
  border-color: var(--border);
}
```

Available theme-aware color variables:
- `--primary`, `--primary-hover`, `--primary-active`
- `--secondary`, `--secondary-hover`, `--secondary-active`
- `--background`, `--surface`, `--surface-elevated`
- `--text-primary`, `--text-secondary`, `--text-tertiary`, `--text-inverse`
- `--border`, `--border-strong`
- `--success`, `--warning`, `--error`, `--info`

### 6. Theme-aware Styling

Use the `data-theme` attribute for conditional styling:

```css
/* Light theme specific */
[data-theme='light'] .my-component {
  background: white;
}

/* Dark theme specific */
[data-theme='dark'] .my-component {
  background: black;
}
```

## Design Tokens Reference

### Colors
- **Primary**: Blue scale (50-950)
- **Secondary**: Purple scale (50-950)
- **Neutral**: Gray scale (50-950)
- **Semantic**: Success (green), Warning (yellow), Error (red), Info (blue)

### Typography
- **Font families**: Sans, Serif, Mono
- **Font sizes**: xs to 9xl
- **Font weights**: 100-900
- **Line heights**: none, tight, snug, normal, relaxed, loose
- **Letter spacing**: tighter to widest

### Spacing
- Scale from 0 to 96 (following Tailwind's 4px base)
- Container max widths (sm to 2xl)

### Border Radius
- From none to full (circle)
- Component-specific presets

### Shadows
- Box shadows: xs to 2xl
- Drop shadows for filters
- 5-level elevation system

### Motion
- Duration: 75ms to 1000ms
- Easing functions
- Prebuilt transitions
- Reduced motion support

### Z-Index
- Standard scale (0-50)
- Component layers (dropdown, modal, tooltip, etc.)

## Best Practices

1. **Use tokens consistently**: Always use design tokens instead of hardcoded values
2. **Theme-aware components**: Use theme context for dynamic theming
3. **Accessibility**: Tokens include reduced motion support
4. **Semantic naming**: Use semantic color names (success, error) over generic ones
5. **Responsive design**: Leverage breakpoint tokens for consistency

## Examples

### Button Component

```tsx
import { useTheme } from './design-system';

function Button({ children, variant = 'primary' }: ButtonProps) {
  const { theme } = useTheme();

  return (
    <button
      style={{
        backgroundColor: variant === 'primary' ? theme.colors.primary : theme.colors.secondary,
        color: theme.colors.textInverse,
        padding: 'var(--spacing-4)',
        borderRadius: 'var(--radius-button)',
        fontSize: 'var(--font-size-base)',
        fontWeight: 'var(--font-weight-medium)',
        transition: 'var(--transition-all)',
        boxShadow: 'var(--shadow-sm)',
      }}
      className="hover:shadow-md"
    >
      {children}
    </button>
  );
}
```

### Card Component

```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: var(--spacing-6);
  box-shadow: var(--elevation-2);
  transition: var(--transition-all);
}

.card:hover {
  box-shadow: var(--elevation-3);
  transform: translateY(-2px);
}
```
