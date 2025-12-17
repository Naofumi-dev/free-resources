import { TrendingUp, BarChart3, RefreshCw, Building2 } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const audiences = [
  {
    icon: TrendingUp,
    title: "Companies Preparing for Growth",
    description: "Organizations planning to scale and seeking systems that grow with them."
  },
  {
    icon: RefreshCw,
    title: "Teams Outgrowing Manual Processes",
    description: "Businesses where manual workflows have become a bottleneck to efficiency."
  },
  {
    icon: BarChart3,
    title: "Organizations Seeking Operational Leverage",
    description: "Companies looking to do more with existing resources through intelligent automation."
  },
  {
    icon: Building2,
    title: "Businesses Investing in Long-Term Systems",
    description: "Teams ready to build infrastructure that supports sustainable growth."
  }
];

const Audience = () => {
  return (
    <section className="relative py-24 lg:py-12 bg-background overflow-hidden w-full">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Designed for <span className="gradient-text">Businesses Ready to Scale</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Strategic solutions for organizations at key growth stages
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {audiences.map((audience, index) => (
            <div 
              key={audience.title}
              className="group bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 card-glow"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 group-hover:from-electric-blue/20 group-hover:to-warm-pink/20 transition-all">
                  <audience.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{audience.title}</h3>
                  <p className="text-muted-foreground">{audience.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
