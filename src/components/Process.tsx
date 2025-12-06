import { Phone, FileSearch, Wrench, TrendingUp, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechTexture from "@/components/TechTexture";

const steps = [
  {
    icon: Phone,
    title: "Data Gathering",
    description: "We collect and analyze your current processes to understand your unique needs."
  },
  {
    icon: FileSearch,
    title: "System Planning",
    description: "We design a strategic roadmap tailored to optimize your workflow."
  },
  {
    icon: Wrench,
    title: "Development",
    description: "We build your custom automation systems with precision and care."
  },
  {
    icon: TrendingUp,
    title: "Optimization & Training",
    description: "Fine-tune performance and train your team to leverage the new systems."
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "We launch your systems and ensure everything runs smoothly from day one."
  }
];

const Process = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">Scalgent Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A proven 5-step process to transform your operations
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
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
