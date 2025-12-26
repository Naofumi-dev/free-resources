import { useEffect, useRef, useState } from "react";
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

// Countup animation hook
const useCountUp = (end: number, isVisible: boolean, duration: number = 2000, prefix: string = '', suffix: string = '') => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      countRef.current = Math.floor(easeOutQuart * end);
      setCount(countRef.current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, isVisible, duration]);

  return `${prefix}${count.toLocaleString()}${suffix}`;
};

const StatCard = ({ value, label, isVisible, delay }: { value: string; label: string; isVisible: boolean; delay: number }) => {
  // Parse the value to extract number and formatting
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const prefix = value.startsWith('$') ? '$' : value.startsWith('+') ? '+' : value.startsWith('-') ? '-' : '';
  const suffix = value.includes('+') && !value.startsWith('+') ? '+' : value.includes('K') ? 'K+' : value.includes('M') ? 'M+' : '';
  
  const displayValue = useCountUp(numericValue, isVisible, 2000, prefix, suffix);

  return (
    <div
      className={`text-center transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{displayValue}</div>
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

        {/* Key Stats with Countup */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 mb-16">
          {stats.map((stat, index) => (
            <StatCard 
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
            className={`flex flex-col md:grid md:grid-cols-2 gap-0 md:gap-6 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 shadow-lg shadow-primary/10 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Video Thumbnail */}
            <div className="relative aspect-video flex items-center justify-center cursor-pointer group bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
              <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 text-primary ml-1" fill="currentColor" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs text-muted-foreground">
                Watch Case Study
              </div>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-center">
              <blockquote className="text-base sm:text-lg md:text-xl text-foreground/90 leading-relaxed mb-4 sm:mb-6">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="mb-4 sm:mb-6">
                <div className="font-semibold text-foreground text-base sm:text-lg">{testimonial.name}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
              
              {/* Metrics */}
              <div className="flex flex-wrap gap-4 sm:gap-6">
                {testimonial.metrics.map((metric) => {
                  const IconComponent = metric.icon;
                  return (
                    <div key={metric.label} className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-bold gradient-text">{metric.value}</div>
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
