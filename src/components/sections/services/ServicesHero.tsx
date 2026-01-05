import { BackgroundBeams } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const heroChecklist = [
  "No obligation, no pressure",
  "30-minute strategy session",
  "Custom roadmap included",
  "Same-day response",
];

interface ServicesHeroProps {
  onOpenCalendly: () => void;
}

const ServicesHero = ({ onOpenCalendly }: ServicesHeroProps) => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center bg-background relative overflow-hidden pt-20">
      <BackgroundBeams className="opacity-40" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            An operational partner you can <span className="gradient-text">rely on</span> to scale.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            We combine AI-powered automation with deep technical expertise to solve your 
            most complex operational challenges and build sustainable systems for growth.
          </p>

          <Button size="lg" className="mb-8" onClick={onOpenCalendly}>
            Schedule 30-min consultation
          </Button>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {heroChecklist.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground text-start">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
