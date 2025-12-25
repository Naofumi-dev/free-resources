import { CheckCircle } from "lucide-react";

export interface Service {
  title: string;
  description: string;
  features: string[];
  projects: {
    title: string;
    description: string;
    image: string;
  }[];
}

interface ServicesGridProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

const ServicesGrid = ({ services, onSelectService }: ServicesGridProps) => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Core Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Six comprehensive solutions designed to transform every aspect of your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col group cursor-pointer p-8"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => onSelectService(service)}
            >
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5 text-sm">{service.description}</p>

              <ul className="space-y-2 mb-5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <span className="text-primary font-medium mt-auto group-hover:underline">View more →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
