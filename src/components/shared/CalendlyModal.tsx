import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CalendlyModal = ({ isOpen, onClose }: CalendlyModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold">Schedule Your Free Consultation</DialogTitle>
        </DialogHeader>
        <div className="p-6 pt-4">
          <iframe
            src="https://api.leadconnectorhq.com/widget/bookings/free-ai-growth-consulting"
            width="100%"
            height="600"
            frameBorder="0"
            title="Schedule a consultation"
            className="rounded-lg"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CalendlyModal;
