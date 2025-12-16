import { TrendingUp, Clock, BarChart3, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechTexture from "@/components/TechTexture";

const outcomes = [
  {
    icon: Clock,
    metric: "85%",
    label: "Faster Response Times",
    description: "Automated systems respond instantly to leads and inquiries."
  },
  {
    icon: TrendingUp,
    metric: "156%",
    label: "Higher Conversion Rates",
    description: "Intelligent routing ensures leads reach the right destination."
  },
  {
    icon: BarChart3,
    metric: "60%",
    label: "Reduced Manual Workload",
    description: "Teams focus on high-value activities instead of repetitive tasks."
  },
  {
    icon: CheckCircle,
    metric: "99.9%",
    label: "System Reliability",
    description: "Automated processes run consistently without interruption."
  }
];

const ClientSuccess = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Operational improvements achieved through AI-powered systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {outcomes.map((outcome, index) => (
            <div 
              key={outcome.label}
              className="bg-card p-6 rounded-2xl border border-border/50 text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 mb-4">
                <outcome.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">{outcome.metric}</div>
              <div className="font-semibold mb-2">{outcome.label}</div>
              <p className="text-sm text-muted-foreground">{outcome.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card p-8 rounded-2xl border border-border/50">
            <blockquote className="text-lg text-foreground mb-4">
              "The automation systems reduced our response time from hours to minutes. Our team now focuses on growth initiatives instead of manual follow-ups."
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-blue/20 to-warm-pink/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">SC</span>
              </div>
              <div>
                <div className="font-semibold">Sarah Chen</div>
                <div className="text-sm text-muted-foreground">CEO, TechFlow Solutions</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
