import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";
import { useRef, useState, useEffect } from "react";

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

const placeholders = ["business", "leads", "sales", "operations"];

const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getGlowStyle = (cardRef: HTMLDivElement | null) => {
    if (!cardRef || !containerRef.current) return {};
    const rect = cardRef.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const cardCenterX = rect.left - containerRect.left + rect.width / 2;
    const cardCenterY = rect.top - containerRect.top + rect.height / 2;
    const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));
    const intensity = Math.max(0, 1 - distance / 400);
    const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
    const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;
    return { "--glow-x": `${relativeX}%`, "--glow-y": `${relativeY}%`, "--glow-intensity": intensity } as React.CSSProperties;
  };

  return (
    <section className="relative py-24 lg:py-12 bg-background overflow-hidden w-full" id="services">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-baseline justify-center gap-3">
            <span>Scale your</span>
            <span className="inline-block relative -bottom-2 h-[1.2em] w-[180px] md:w-[240px] overflow-hidden">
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
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Business capabilities that drive efficiency and growth
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const cardRef = useRef<HTMLDivElement>(null);
            return (
              <div 
                key={service.title}
                ref={cardRef}
                className="card-magnetic-glow card-top-gradient bg-card p-8 rounded-2xl"
                style={{ ...getGlowStyle(cardRef.current), animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
