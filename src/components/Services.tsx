import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const services = [
  {
    icon: Zap,
    title: "Automated Operations",
    description: "Reduce manual workload and improve consistency across all business processes."
  },
  {
    icon: TrendingUp,
    title: "Scalable Marketing Systems",
    description: "Run campaigns and follow-ups automatically with intelligent targeting."
  },
  {
    icon: Filter,
    title: "High-Performance Funnels",
    description: "Convert leads more efficiently with intelligent routing and nurturing."
  },
  {
    icon: Globe,
    title: "Modern Websites",
    description: "Built to support automation, conversion, and seamless integrations."
  },
  {
    icon: Database,
    title: "Connected CRM Systems",
    description: "Centralize data and streamline workflows across all customer touchpoints."
  },
  {
    icon: FileText,
    title: "Operational Clarity",
    description: "Documented processes that scale with growth and ensure consistency."
  }
];

const Services = () => {
  return (
    <section className="relative py-24 lg:py-12 bg-background overflow-hidden w-full" id="services">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="gradient-text">AI-Powered Operations</span> Enable
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Business capabilities that drive efficiency and growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-glow bg-card p-8 rounded-2xl border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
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
