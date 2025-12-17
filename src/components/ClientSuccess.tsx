import { useEffect, useRef, useState } from "react";
import { Play, TrendingUp, Clock, DollarSign } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote: "What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metrics: [
      { icon: TrendingUp, value: "+156%", label: "Conversion Rate" },
      { icon: Clock, value: "-85%", label: "Response Time" },
    ],
    videoThumbnail: "linear-gradient(135deg, hsl(var(--primary)/0.2), hsl(var(--secondary)/0.2))",
  },
  {
    name: "Marcus Thompson",
    role: "Owner, StyleCraft Salon",
    quote: "The automated booking system paid for itself in the first month. No more missed appointments.",
    metrics: [
      { icon: DollarSign, value: "+$8.5K", label: "Monthly Revenue" },
      { icon: Clock, value: "-72%", label: "No-Show Rate" },
    ],
    videoThumbnail: "linear-gradient(135deg, hsl(var(--secondary)/0.2), hsl(var(--primary)/0.2))",
  },
];

// Background pattern component
const AnalyticsBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Grid pattern */}
    <div 
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
          linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
    
    {/* Floating chart elements */}
    <svg className="absolute top-20 left-10 w-32 h-20 opacity-[0.06]" viewBox="0 0 100 50">
      <path d="M0 40 Q25 35, 40 25 T80 15 T100 10" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
    
    <svg className="absolute bottom-32 right-20 w-40 h-24 opacity-[0.06]" viewBox="0 0 100 50">
      <rect x="5" y="30" width="8" height="20" fill="currentColor" />
      <rect x="20" y="20" width="8" height="30" fill="currentColor" />
      <rect x="35" y="25" width="8" height="25" fill="currentColor" />
      <rect x="50" y="10" width="8" height="40" fill="currentColor" />
      <rect x="65" y="15" width="8" height="35" fill="currentColor" />
      <rect x="80" y="5" width="8" height="45" fill="currentColor" />
    </svg>
    
    {/* Gradient orbs */}
    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
  </div>
);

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

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-12 bg-muted/30 overflow-hidden w-full">
      <AnalyticsBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Results</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear directly from businesses that transformed their operations
          </p>
        </div>

        {/* Key Stats */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 mb-16">
          {[
            { value: "127+", label: "Businesses Automated" },
            { value: "$12M+", label: "Client Cost Savings" },
            { value: "50K+", label: "Hours Saved" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Video Testimonials */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`grid md:grid-cols-2 gap-6 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 200 + 300}ms` }}
            >
              {/* Video Thumbnail */}
              <div 
                className={`relative aspect-video md:aspect-auto min-h-[240px] flex items-center justify-center cursor-pointer group ${index % 2 === 1 ? 'md:order-2' : ''}`}
                style={{ background: testimonial.videoThumbnail }}
              >
                {/* Play button */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
                </div>
                
                {/* Decorative elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-xs text-muted-foreground">
                  Watch Case Study
                </div>
              </div>

              {/* Content */}
              <div className={`p-6 md:p-8 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <blockquote className="text-lg text-foreground/90 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="mb-6">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
                
                {/* Metrics */}
                <div className="flex gap-6">
                  {testimonial.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <metric.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-lg font-bold gradient-text">{metric.value}</div>
                        <div className="text-xs text-muted-foreground">{metric.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
