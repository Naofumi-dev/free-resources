import { Phone, FileSearch, Settings, CheckCircle, Rocket, LucideIcon } from "lucide-react";

interface ProcessStep {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    icon: Phone,
    number: "01",
    title: "Business Analysis",
    description: "Review processes to identify automation opportunities with precision.",
  },
  {
    icon: FileSearch,
    number: "02",
    title: "System Design",
    description: "Develop a strategic roadmap for optimal architecture and scalability.",
  },
  {
    icon: Settings,
    number: "03",
    title: "Development",
    description: "Build custom automation systems with deep technical precision.",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Optimization",
    description: "Fine-tune performance and train teams on workflows for maximum ROI.",
  },
  {
    icon: Rocket,
    number: "05",
    title: "Deployment",
    description: "Launch with ongoing monitoring for reliable, long-term operation.",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven 5-step approach to transforming your business operations
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {processSteps.map((step, index) => (
            <div key={step.title} className="text-center relative">
              <div className="mb-4 inline-flex p-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-sm font-bold text-primary mb-2">{step.number}</div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

              {/* Connector line */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
