import { Headphones, Lightbulb, Wrench, GraduationCap, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechTexture from "@/components/TechTexture";

const steps = [
  {
    icon: Headphones,
    title: "We Listen",
    description: "We take time to understand your business, your challenges, and how you actually work."
  },
  {
    icon: Lightbulb,
    title: "We Design Around You",
    description: "We create a clear plan tailored to your goals—no cookie-cutter solutions."
  },
  {
    icon: Wrench,
    title: "We Build It Right",
    description: "Your custom systems are built carefully, with minimal disruption to your day-to-day."
  },
  {
    icon: GraduationCap,
    title: "We Train Your Team",
    description: "You and your team learn exactly how to use the new systems with confidence."
  },
  {
    icon: Rocket,
    title: "You Run Smoother",
    description: "Your workflows go live, and we stay close to ensure everything works perfectly."
  }
];

const Process = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Your <span className="gradient-text">Journey Looks Like</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A clear, supportive process from start to finish
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {steps.map((step, index) => (
            <div 
              key={step.title}
              className="bg-card p-6 rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-electric-blue/20 to-warm-pink/20 animate-glow">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-bold text-primary mb-2">Step {index + 1}</div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Talk Through Your Challenges</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
