import { Button } from '@/design-system/ui/button';

export const AppFooter = () => {
  return (
    <footer className="bg-foreground/95 py-6 text-sm text-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <div className="flex flex-wrap items-center gap-6">
          <Button type="button" variant="ghost" className="h-auto px-0 text-background">
            Privacy
          </Button>
          <Button type="button" variant="ghost" className="h-auto px-0 text-background">
            Accessibility
          </Button>
          <Button type="button" variant="ghost" className="h-auto px-0 text-background">
            Terms
          </Button>
          <Button type="button" variant="ghost" className="h-auto px-0 text-background">
            Helpline
          </Button>
        </div>
        <div className="text-background/80">© 2026 MetroScoot</div>
      </div>
    </footer>
  );
};

export default AppFooter;
