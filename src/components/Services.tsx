import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "AI Automations",
    description: "Transform manual workflows into intelligent, self-running systems that work 24/7."
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Build scalable marketing engines with automated campaigns and intelligent targeting."
  },
  {
    icon: Filter,
    title: "Funnel Building",
    description: "Create high-converting customer journeys that nurture leads into loyal customers."
  },
  {
    icon: Globe,
    title: "Website Creation",
    description: "Launch modern, automation-ready websites that convert visitors into customers."
  },
  {
    icon: Database,
    title: "CRM Setup",
    description: "Implement smart customer relationship systems with automated pipelines and routing."
  },
  {
    icon: FileText,
    title: "SOP Refinement",
    description: "Document and optimize your processes for consistent, scalable operations."
  }
];

const Services = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden" id="services">
      {/* Gradient Stream Background */}
      <div className="gradient-stream" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="gradient-text">Scalgent</span> Does
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Six core services that transform how your business operates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-glow bg-card p-8 rounded-2xl border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
