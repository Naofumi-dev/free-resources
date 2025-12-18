import { useEffect, useRef, useState, useCallback } from "react";
import { Play, TrendingUp, Clock, DollarSign } from "lucide-react";

const testimonial = {
  name: "Sarah Chen",
  role: "CEO, TechFlow Solutions",
  quote: "What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
  metrics: [
    { icon: TrendingUp, value: "+156%", label: "Conversion Rate" },
    { icon: Clock, value: "-85%", label: "Response Time" },
  ],
};

// CountUp hook for animated numbers
const useCountUp = (end: number, duration: number = 2000, start: number = 0, isActive: boolean = false) => {
  const [count, setCount] = useState(start);
  
  useEffect(() => {
    if (!isActive) return;
    
    let startTime: number | null = null;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease out cubic for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(start + (end - start) * easeOut));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start, isActive]);
  
  return count;
};

// Flowing lines background
const FlowBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Gradient orbs */}
    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
    <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
    
    {/* Flowing curves */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 1200 800" preserveAspectRatio="none">
      <path 
        d="M0 400 Q300 300, 600 400 T1200 400" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
      />
      <path 
        d="M0 500 Q400 400, 800 500 T1200 450" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5"
      />
      <path 
        d="M0 300 Q200 350, 500 300 T1200 350" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1"
      />
    </svg>
  </div>
);

// Stat component with countup
const AnimatedStat = ({ 
  value, 
  label, 
  isVisible, 
  delay 
}: { 
  value: string; 
  label: string; 
  isVisible: boolean; 
  delay: number;
}) => {
  // Parse the value to extract number and format
  const parseValue = (val: string) => {
    const hasPlus = val.includes('+');
    const hasDollar = val.includes('$');
    const hasM = val.includes('M');
    const hasK = val.includes('K');
    const numMatch = val.match(/[\d.]+/);
    const num = numMatch ? parseFloat(numMatch[0]) : 0;
    return { num, hasPlus, hasDollar, hasM, hasK };
  };

  const { num, hasPlus, hasDollar, hasM, hasK } = parseValue(value);
  const count = useCountUp(num, 2000, 0, isVisible);

  const formatValue = () => {
    let result = '';
    if (hasDollar) result += '$';
    result += count;
    if (hasM) result += 'M';
    if (hasK) result += 'K';
    if (hasPlus) result += '+';
    return result;
  };

  return (
    <div
      className={`text-center transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{formatValue()}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

const ClientSuccess = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const stats = [
    { value: "127+", label: "Businesses Automated" },
    { value: "$12M+", label: "Client Cost Savings" },
    { value: "50K+", label: "Hours Saved" },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-12 overflow-hidden w-full" style={{ background: 'linear-gradient(to bottom, #f0f0f5, #ffffff)' }}>
      <FlowBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Results</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear directly from businesses that transformed their operations
          </p>
        </div>

        {/* Key Stats with CountUp */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 mb-16">
          {stats.map((stat, index) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              label={stat.label}
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Featured Video Testimonial */}
          <div
            className={`grid md:grid-cols-2 gap-6 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 shadow-lg shadow-primary/10 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Video Thumbnail */}
            <div className="relative aspect-video md:aspect-auto min-h-[280px] flex items-center justify-center cursor-pointer group bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
              <div className="relative z-10 w-20 h-20 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs text-muted-foreground">
                Watch Case Study
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <blockquote className="text-xl text-foreground/90 leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="mb-6">
                <div className="font-semibold text-foreground text-lg">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
              
              {/* Metrics */}
              <div className="flex gap-6">
                {testimonial.metrics.map((metric) => {
                  const IconComponent = metric.icon;
                  return (
                    <div key={metric.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-lg font-bold gradient-text">{metric.value}</div>
                        <div className="text-xs text-muted-foreground">{metric.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
