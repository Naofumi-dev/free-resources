import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const services = [
  {
    icon: Zap,
    problem: "When repetitive tasks eat up your day",
    result: "Your workflows run automatically in the background"
  },
  {
    icon: TrendingUp,
    problem: "When marketing feels scattered and inconsistent",
    result: "Your campaigns run on autopilot with smart targeting"
  },
  {
    icon: Filter,
    problem: "When leads go cold before you can follow up",
    result: "Every prospect is nurtured at the right time"
  },
  {
    icon: Globe,
    problem: "When your website isn't converting visitors",
    result: "You get a site that works as hard as you do"
  },
  {
    icon: Database,
    problem: "When customer info is scattered everywhere",
    result: "All your data lives in one smart system"
  },
  {
    icon: FileText,
    problem: "When your processes feel chaotic",
    result: "Your team follows clear, consistent workflows"
  }
];

const Services = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden" id="services">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How We Help <span className="gradient-text">You Scale</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every solution starts with your challenge and ends with your peace of mind
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="card-glow bg-card p-8 rounded-2xl border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground mb-3 text-sm">{service.problem}</p>
              <p className="text-lg font-semibold text-foreground leading-relaxed">→ {service.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
