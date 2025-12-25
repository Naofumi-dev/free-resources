import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { AnimatedCurves } from "@/components/common";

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
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <AnimatedCurves />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            We build intelligent automation systems that cut operational costs by{" "}
            <span className="gradient-text">40%</span> while scaling your revenue — without hiring more staff
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive solutions combining AI automation, web development, SEO, and digital marketing to transform
            growing businesses into industry leaders
          </p>

          <Button size="lg" className="mb-8" onClick={onOpenCalendly}>
            Schedule Your Free Consultation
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
