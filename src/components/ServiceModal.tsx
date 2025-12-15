import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
}

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    title: string;
    description: string;
    features: string[];
    projects: Project[];
  } | null;
}

const ServiceModal = ({ isOpen, onClose, service }: ServiceModalProps) => {
  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{service.title} Projects</DialogTitle>
        </DialogHeader>
        
        <div className="mt-4">
          <p className="text-muted-foreground mb-6">{service.description}</p>
          
          <div className="mb-6">
            <h4 className="font-semibold mb-3">What's Included:</h4>
            <ul className="grid grid-cols-2 gap-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <h4 className="font-semibold mb-4">Featured Projects</h4>
          <div className="grid md:grid-cols-2 gap-6">
            {service.projects.map((project, index) => (
              <div 
                key={index}
                className="bg-muted/50 rounded-xl overflow-hidden border border-border/50"
              >
                <div className="aspect-video bg-muted">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h5 className="font-semibold mb-2">{project.title}</h5>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;
