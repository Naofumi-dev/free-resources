import { Zap, TrendingUp, Filter, Globe, Database, FileText, ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  const getCardGlowStyle = (index: number) => {
    // Reset glow when not hovered
    if (hoveredIndex !== index) {
      return {
        "--glow-x": "50%",
        "--glow-y": "50%",
        "--glow-opacity": 0,
      } as React.CSSProperties;
    }

    const card = cardRefs.current[index];
    if (!card || !containerRef.current) return { "--glow-opacity": 0 } as React.CSSProperties;

    const rect = card.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cardCenterX = rect.left - containerRect.left + rect.width / 2;
    const cardCenterY = rect.top - containerRect.top + rect.height / 2;

    const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));

    const maxDistance = 350;
    const intensity = Math.max(0, 1 - distance / maxDistance);

    const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
    const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;

    return {
      "--glow-x": `${relativeX}%`,
      "--glow-y": `${relativeY}%`,
      "--glow-opacity": intensity * 0.2,
    } as React.CSSProperties;
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden w-full z-10" id="services" style={{ backgroundColor: '#e8e8ef' }}>
      {/* Subtle grid pattern background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-sm font-medium tracking-widest text-primary uppercase">Services</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl">
            <span className="text-foreground">Scale your </span>
            <span className="inline-block relative h-[1.2em] w-[200px] md:w-[300px] overflow-hidden align-bottom">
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
        <div ref={containerRef} onMouseMove={handleMouseMove} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => (cardRefs.current[index] = el)}
              className="group relative bg-card rounded-2xl p-5 lg:p-6 transition-all duration-300 border border-border/60 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
              style={getCardGlowStyle(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Magnetic glow effect */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(600px circle at var(--glow-x, 50%) var(--glow-y, 50%), hsl(var(--primary) / var(--glow-opacity, 0)), transparent 40%)`,
                }}
              />

              {/* Card border glow */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(400px circle at var(--glow-x, 50%) var(--glow-y, 50%), hsl(var(--primary) / calc(var(--glow-opacity, 0) * 0.5)), transparent 40%)`,
                  padding: "1px",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "xor",
                  WebkitMaskComposite: "xor",
                }}
              />

              <div className="relative z-10">
                {/* Number + Icon row */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-mono text-muted-foreground/50 tracking-wider">{service.number}</span>
                  <div
                    className={`p-2.5 rounded-xl border-2 transition-all duration-300 ${
                      hoveredIndex === index
                        ? "border-primary/40 bg-primary/10 shadow-lg shadow-primary/10"
                        : "border-border bg-muted/30"
                    }`}
                  >
                    <service.icon
                      className={`w-4 h-4 transition-colors duration-300 ${
                        hoveredIndex === index ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>

                {/* Learn more link */}
                <div
                  className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                    hoveredIndex === index
                      ? "text-primary translate-x-0 opacity-100"
                      : "text-muted-foreground -translate-x-2 opacity-0"
                  }`}
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom accent line */}
              <div
                className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
