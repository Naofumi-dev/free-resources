import { Check } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const situations = [
  "You're growing, but your systems haven't caught up",
  "You spend more time managing than leading",
  "Follow-ups and tasks keep slipping through the cracks",
  "Your tools don't work together the way they should",
  "You want to scale without hiring more people",
  "You're tired of doing the same manual work every day"
];

const Audience = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Is This <span className="gradient-text">Right for You?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See if any of these sound like your situation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {situations.map((situation, index) => (
              <div 
                key={index}
                className="group flex items-start gap-4 bg-card p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex-shrink-0 mt-0.5 p-1.5 rounded-full bg-gradient-to-br from-electric-blue/20 to-warm-pink/20 group-hover:from-electric-blue/30 group-hover:to-warm-pink/30 transition-all">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <p className="text-foreground font-medium">{situation}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl text-muted-foreground">
              If this sounds like you, <span className="text-foreground font-semibold">you're not alone</span>—and we can help.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;
