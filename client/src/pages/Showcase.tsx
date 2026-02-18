import React, { useState } from 'react';
import { Button } from '@/design-system';
import { useTheme } from '@/providers';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'error' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ComponentSection {
  id: string;
  label: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const componentSections: ComponentSection[] = [
  { id: 'buttons', label: 'Buttons' },
  // Future: { id: 'inputs', label: 'Inputs' },
  // Future: { id: 'cards', label: 'Cards' },
];

const buttonVariants: {
  variant: ButtonVariant;
  label: string;
  description: string;
}[] = [
  {
    variant: 'primary',
    label: 'Primary',
    description: 'Main call-to-action. Drives the user forward.',
  },
  {
    variant: 'secondary',
    label: 'Secondary',
    description: 'Complements the primary action.',
  },
  {
    variant: 'success',
    label: 'Success',
    description: 'Confirms, saves, or submits.',
  },
  {
    variant: 'error',
    label: 'Error',
    description: 'Destructive or irreversible operations.',
  },
  {
    variant: 'ghost',
    label: 'Ghost',
    description: 'Low-emphasis or tertiary actions.',
  },
];

const buttonSizes: { size: ButtonSize; label: string }[] = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
];

/* ------------------------------------------------------------------ */
/*  Section heading                                                    */
/* ------------------------------------------------------------------ */

const SectionHeading: React.FC<{
  id: string;
  title: string;
  description: string;
}> = ({ id, title, description }) => (
  <div id={id} className="scroll-mt-24 mb-10">
    <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
    <p className="text-text-secondary mt-2 text-lg leading-relaxed max-w-2xl">{description}</p>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Button section                                                     */
/* ------------------------------------------------------------------ */

const ButtonSection: React.FC = () => (
  <section>
    <SectionHeading
      id="buttons"
      title="Buttons"
      description="Interactive elements for triggering actions. Available in five semantic variants and three sizes."
    />

    {/* Variant + Size matrix */}
    <div className="bg-surface border border-border rounded-xl overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider py-4 px-6 w-44">
              Variant
            </th>
            {buttonSizes.map(s => (
              <th
                key={s.size}
                className="text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider py-4 px-6"
              >
                {s.label}
              </th>
            ))}
            <th className="text-left text-xs font-semibold text-text-tertiary uppercase tracking-wider py-4 px-6">
              Disabled
            </th>
          </tr>
        </thead>
        <tbody>
          {buttonVariants.map((v, i) => (
            <tr
              key={v.variant}
              className={i < buttonVariants.length - 1 ? 'border-b border-border/40' : ''}
            >
              <td className="py-5 px-6 align-middle">
                <p className="font-semibold text-sm">{v.label}</p>
                <p className="text-text-tertiary text-xs mt-0.5 leading-snug">{v.description}</p>
              </td>

              {buttonSizes.map(s => (
                <td key={s.size} className="py-5 px-6 align-middle">
                  <Button variant={v.variant} size={s.size}>
                    {v.label}
                  </Button>
                </td>
              ))}

              <td className="py-5 px-6 align-middle">
                <Button variant={v.variant} size="md" disabled>
                  {v.label}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Real-world examples */}
    <h3 className="text-xl font-semibold mt-14 mb-6">Usage examples</h3>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <ExampleCard title="Action bar">
        <div className="flex items-center gap-3">
          <Button variant="primary" size="md">
            Save changes
          </Button>
          <Button variant="ghost" size="md">
            Cancel
          </Button>
        </div>
      </ExampleCard>

      <ExampleCard title="Destructive confirmation">
        <div className="flex items-center gap-3">
          <Button variant="error" size="md">
            Delete account
          </Button>
          <Button variant="ghost" size="md">
            Keep account
          </Button>
        </div>
      </ExampleCard>

      <ExampleCard title="Full width">
        <Button variant="primary" size="lg" className="w-full">
          Continue to checkout
        </Button>
      </ExampleCard>

      <ExampleCard title="Button group">
        <div className="flex items-center gap-3">
          <Button variant="success" size="sm">
            Approve
          </Button>
          <Button variant="error" size="sm">
            Reject
          </Button>
          <Button variant="secondary" size="sm">
            Review
          </Button>
        </div>
      </ExampleCard>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Shared cards                                                       */
/* ------------------------------------------------------------------ */

const ExampleCard: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="bg-surface border border-border rounded-xl p-6">
    <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-5">
      {title}
    </p>
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export const Showcase: React.FC = () => {
  const { actualTheme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('buttons');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-background text-text-primary min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="px-8 h-14 flex items-center justify-between">
          <h1 className="text-lg font-bold tracking-tight">
            <span className="text-primary">Design</span>{' '}
            <span className="text-text-secondary font-medium">System</span>
          </h1>

          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {actualTheme === 'dark' ? '☀ Light' : '☾ Dark'}
          </Button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 w-full">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-52 shrink-0 border-r border-border px-4 py-8 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
          <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-4 px-3">
            Components
          </p>

          <nav className="flex flex-col gap-1">
            {componentSections.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                  activeSection === s.id
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-border mx-3">
            <p className="text-xs text-text-tertiary leading-relaxed">
              More components coming soon.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 px-8 md:px-12 py-10">
          {/* Hero */}
          <div className="mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Component Library
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Build faster with
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                reusable components.
              </span>
            </h2>
            <p className="text-text-secondary text-lg mt-4 max-w-xl leading-relaxed">
              Explore, test, and copy production-ready UI primitives. Every component uses design
              tokens and adapts to light & dark themes automatically.
            </p>
          </div>

          {/* Component sections */}
          <div className="space-y-24">
            <ButtonSection />
            {/* Future sections render here */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Showcase;
