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
  onOpenCalendly: () => void;
  service: {
    title: string;
    description: string;
    features: string[];
    projects: Project[];
    partnershipNote?: string;
  } | null;
}

const ServiceModal = ({ isOpen, onClose, onOpenCalendly, service }: ServiceModalProps) => {
  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0 border-none bg-background/95 backdrop-blur-xl">
        <div className="p-8 md:p-14">
          <DialogHeader className="mb-8">
            <DialogTitle className="text-3xl md:text-4xl font-bold">{service.title}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-12">
            {/* 1. Service Overview */}
            <section>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              <p className="mt-4 text-primary font-medium">
                Focused on outcomes and long-term scalability.
              </p>
            </section>
            
            {/* 2. Core Capabilities */}
            <section>
              <h4 className="text-sm uppercase tracking-widest font-bold text-foreground mb-6">Core Capabilities</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-primary/60 flex-shrink-0" />
                    <span className="text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Example Projects */}
            <section>
              <h4 className="text-sm uppercase tracking-widest font-bold text-foreground mb-6">Example Outcomes</h4>
              <div className="grid md:grid-cols-2 gap-6">
                {service.projects.map((project, index) => (
                  <div 
                    key={index}
                    className="bg-muted/30 rounded-2xl overflow-hidden border border-border/50 group/project"
                  >
                    <div className="aspect-video bg-muted relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/project:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <h5 className="font-bold text-lg mb-2">{project.title}</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Partnership Integration */}
            <section className="bg-primary/[0.03] border border-primary/10 rounded-2xl p-8">
              <h4 className="text-sm uppercase tracking-widest font-bold text-primary mb-4">How This Fits Into Our Partnership</h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.partnershipNote || "This service is part of a broader operational solution, working in tandem with our other capabilities to ensure your business scales reliably and sustainably."}
              </p>
            </section>

            {/* 5. CTA */}
            <div className="pt-4 border-t border-border/50 text-center">
              <button 
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors mb-6 block mx-auto underline"
              >
                Close exploration
              </button>
              <p className="text-sm text-muted-foreground mb-4">Interested in how this applies to your business?</p>
              <button 
                className="inline-flex items-center justify-center p-4 bg-primary text-primary-foreground rounded-xl font-bold transition-all hover:shadow-xl hover:-translate-y-1"
                onClick={() => {
                  onClose();
                  onOpenCalendly();
                }}
              >
                Discuss this service
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;
