import { AlertTriangle, CheckCircle, Quote } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const challenges = [
  "Manual processes that limit capacity",
  "Disconnected tools and fragmented data",
  "Slow response times and missed opportunities",
];

const advantages = [
  "Automated workflows that scale with demand",
  "Intelligent systems that work around the clock",
  "Data-driven operations that optimize continuously",
];

const ValueFraming = () => {
  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Reid Hoffman Quote */}
          <div className="mt-12 max-w-2xl mx-auto">
            <blockquote className="relative text-center">
              <Quote className="w-8 h-8 text-primary/30 mx-auto mb-4" />
              <p className="text-xl md:text-2xl font-heading italic text-foreground/90 leading-relaxed">
                "AI is going to reshape every industry and every job."
              </p>
              <footer className="mt-4 text-muted-foreground">
                <cite className="not-italic">
                  <span className="font-semibold text-foreground">Reid Hoffman</span>
                  <span className="mx-2">—</span>
                  <span>Co-founder, LinkedIn</span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
