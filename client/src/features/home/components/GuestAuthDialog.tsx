import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/design-system/ui/dialog';

interface GuestAuthDialogProps {
  open: boolean;
  onClose: () => void;
}

export const GuestAuthDialog = ({ open, onClose }: GuestAuthDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={openState => (!openState ? onClose() : null)}>
      <DialogContent className="max-w-md text-center [&_[data-slot=dialog-close]]:border [&_[data-slot=dialog-close]]:border-red-500 [&_[data-slot=dialog-close]]:ring-0 [&_[data-slot=dialog-close]]:ring-offset-0 [&_[data-slot=dialog-close]]:outline-none [&_[data-slot=dialog-close]]:focus-visible:ring-0 [&_[data-slot=dialog-close]]:focus-visible:border-red-500 [&_[data-slot=dialog-close]]:focus-visible:outline-none">
        <DialogHeader>
          <DialogTitle>Login required</DialogTitle>
          <DialogDescription>Please sign up or login to continue.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default GuestAuthDialog;
