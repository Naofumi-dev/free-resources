import { Play, TrendingUp, Clock, BarChart3, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote:
      "Scalgent transformed our sales process completely. What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metrics: [
      { label: "Lead Response Time", value: "-85%", color: "from-electric-blue to-warm-pink", progress: 85 },
      { label: "Conversion Rate", value: "+156%", color: "from-warm-pink to-electric-blue", progress: 75 },
      { label: "Team Productivity", value: "+210%", color: "from-electric-blue to-warm-pink", progress: 90 },
    ],
  },
];

const outcomes = [
  {
    icon: Clock,
    metric: 85,
    suffix: "%",
    label: "Faster Response Times",
    description: "Automated systems respond instantly to leads and inquiries.",
  },
  {
    icon: TrendingUp,
    metric: 156,
    suffix: "%",
    label: "Higher Conversion Rates",
    description: "Intelligent routing ensures leads reach the right destination.",
  },
  {
    icon: BarChart3,
    metric: 60,
    suffix: "%",
    label: "Reduced Manual Workload",
    description: "Teams focus on high-value activities instead of repetitive tasks.",
  },
  {
    icon: CheckCircle,
    metric: 99.9,
    suffix: "%",
    label: "System Reliability",
    description: "Automated processes run consistently without interruption.",
  },
];

const AnimatedNumber = ({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <span>
      {value % 1 !== 0 ? displayValue.toFixed(1) : Math.floor(displayValue)}
      {suffix}
    </span>
  );
};

const AnimatedProgressBar = ({ progress, color, isVisible }: { progress: number; color: string; isVisible: boolean }) => {
  return (
    <div className="h-2 bg-muted rounded-full overflow-hidden">
      <div 
        className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
        style={{ width: isVisible ? `${progress}%` : '0%' }}
      />
    </div>
  );
};

const ClientSuccess = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-8 bg-muted/30 overflow-hidden w-full">
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="container mx-auto px-6 relative z-10"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Operational improvements achieved through AI-powered systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-10">
          {outcomes.map((outcome, index) => {
            const cardRef = useRef<HTMLDivElement>(null);
            return (
              <div
                key={outcome.label}
                ref={cardRef}
                className="bg-card p-4 rounded-xl card-magnetic-glow text-center"
                style={{ ...getGlowStyle(cardRef.current), animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-2 rounded-lg bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 mb-3">
                  <outcome.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">
                  <AnimatedNumber value={outcome.metric} suffix={outcome.suffix} isVisible={isVisible} />
                </div>
                <div className="font-semibold text-sm mb-1">{outcome.label}</div>
                <p className="text-xs text-muted-foreground">{outcome.description}</p>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => {
            const cardRef = useRef<HTMLDivElement>(null);
            return (
              <div
                key={testimonial.name}
                ref={cardRef}
                className="bg-card rounded-xl overflow-hidden card-magnetic-glow"
                style={{ ...getGlowStyle(cardRef.current), animationDelay: `${index * 0.1}s` }}
              >
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Video Section */}
                  <div className="aspect-video bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 flex items-center justify-center relative group cursor-pointer">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all"></div>
                    <div className="relative z-10 w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-primary ml-1" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <blockquote className="text-base text-foreground mb-4 leading-relaxed">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="mb-4">
                        <div className="font-bold text-foreground text-sm">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {testimonial.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-muted-foreground">{metric.label}</span>
                            <span className="font-bold text-sm gradient-text">{metric.value}</span>
                          </div>
                          <AnimatedProgressBar progress={metric.progress} color={metric.color} isVisible={isVisible} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
