import { Sparkles, TrendingUp, BarChart3, RefreshCw, Store, Clock } from "lucide-react";

const audiences = [
  {
    icon: Sparkles,
    title: "Startups",
    description: "Businesses building from the ground up and needing smart systems from day one."
  },
  {
    icon: TrendingUp,
    title: "Growing Businesses",
    description: "Teams expanding fast and looking to automate everyday work."
  },
  {
    icon: BarChart3,
    title: "Revenue Plateau Companies",
    description: "Brands stuck at a ceiling and ready to unlock new growth."
  },
  {
    icon: RefreshCw,
    title: "Old-System Companies",
    description: "Businesses running on outdated processes that need modernizing."
  },
  {
    icon: Store,
    title: "Local Service Businesses",
    description: "Shops and service providers who want smoother, faster daily operations."
  },
  {
    icon: Clock,
    title: "Time-Drained Small Businesses",
    description: "Owners who want to save hours and get their time back without hiring more people."
  }
];

const Audience = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Gradient Stream Background */}
      <div className="gradient-stream" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who We <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From startups to established businesses, we help teams scale smarter
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
