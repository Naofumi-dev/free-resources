import { AlertTriangle, CheckCircle } from "lucide-react";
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
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Challenge Column */}
            <div className="bg-card p-8 rounded-2xl border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-muted">
                  <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-muted-foreground">
                  Why Businesses Struggle to Scale
                </h3>
              </div>
              <ul className="space-y-4">
                {challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                    <span className="text-foreground">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Advantage Column */}
            <div className="bg-card p-8 rounded-2xl border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  How High-Performers Operate
                </h3>
              </div>
              <ul className="space-y-4">
                {advantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-foreground">{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-center text-muted-foreground mt-10 text-lg max-w-2xl mx-auto">
            AI-powered operations are becoming the standard for businesses that want to compete and grow efficiently.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
