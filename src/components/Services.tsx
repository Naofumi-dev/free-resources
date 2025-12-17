import { Zap, TrendingUp, Filter, Globe, Database, FileText, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const services = [
  {
    icon: Zap,
    title: "Automated Operations",
    description: "Reduce manual workload and improve consistency across all business processes.",
    number: "01",
  },
  {
    icon: TrendingUp,
    title: "Scalable Marketing",
    description: "Run campaigns and follow-ups automatically with intelligent targeting.",
    number: "02",
  },
  {
    icon: Filter,
    title: "High-Performance Funnels",
    description: "Convert leads more efficiently with intelligent routing and nurturing.",
    number: "03",
  },
  {
    icon: Globe,
    title: "Modern Websites",
    description: "Built to support automation, conversion, and seamless integrations.",
    number: "04",
  },
  {
    icon: Database,
    title: "Connected CRM",
    description: "Centralize data and streamline workflows across all customer touchpoints.",
    number: "05",
  },
  {
    icon: FileText,
    title: "Operational Clarity",
    description: "Documented processes that scale with growth and ensure consistency.",
    number: "06",
  },
];

const placeholders = ["business", "leads", "sales", "operations"];

const Services = () => {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 lg:py-32 bg-background overflow-hidden w-full" id="services">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-sm font-medium tracking-widest text-primary uppercase">Services</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl">
            <span className="text-foreground">Scale your </span>
            <span className="inline-block relative h-[1.2em] w-[180px] md:w-[280px] overflow-hidden align-bottom">
              {placeholders.map((word, index) => (
                <span
                  key={word}
                  className={`gradient-text absolute left-0 bottom-0 transition-all duration-500 ease-out ${
                    index === currentPlaceholder
                      ? "translate-y-0 opacity-100"
                      : index < currentPlaceholder || (currentPlaceholder === 0 && index === placeholders.length - 1)
                        ? "-translate-y-full opacity-0"
                        : "translate-y-full opacity-0"
                  }`}
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-xl">
            Business capabilities engineered to drive efficiency, reduce overhead, and accelerate growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/50 rounded-2xl overflow-hidden">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-background p-8 lg:p-10 transition-all duration-500"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Hover background effect */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 transition-opacity duration-500 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
              
              <div className="relative z-10">
                {/* Number + Icon row */}
                <div className="flex items-start justify-between mb-8">
                  <span className="text-xs font-mono text-muted-foreground/60 tracking-wider">
                    {service.number}
                  </span>
                  <div className={`p-3 rounded-xl border transition-all duration-300 ${
                    hoveredIndex === index 
                      ? 'border-primary/30 bg-primary/5' 
                      : 'border-border/50 bg-transparent'
                  }`}>
                    <service.icon className={`w-5 h-5 transition-colors duration-300 ${
                      hoveredIndex === index ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Learn more link */}
                <div className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                  hoveredIndex === index 
                    ? 'text-primary translate-x-0 opacity-100' 
                    : 'text-muted-foreground -translate-x-2 opacity-0'
                }`}>
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary to-secondary transition-all duration-500 ${
                hoveredIndex === index ? 'w-full' : 'w-0'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
