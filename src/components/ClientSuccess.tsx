import { useEffect, useRef, useState } from "react";
import { Play, TrendingUp, Clock, DollarSign, Quote } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  metrics: { icon: LucideIcon; value: string; label: string }[];
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote: "What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metrics: [
      { icon: TrendingUp, value: "+156%", label: "Conversion Rate" },
      { icon: Clock, value: "-85%", label: "Response Time" },
    ],
  },
  {
    name: "Marcus Thompson",
    role: "Owner, StyleCraft Salon",
    quote: "The automated booking system paid for itself in the first month. No more missed appointments.",
    metrics: [
      { icon: DollarSign, value: "+$8.5K", label: "Monthly Revenue" },
      { icon: Clock, value: "-72%", label: "No-Show Rate" },
    ],
  },
  {
    name: "Dr. Amanda Rivera",
    role: "Director, Urban Dental Care",
    quote: "Insurance verification used to be a nightmare. Now our staff can focus on patient care instead of paperwork.",
    metrics: [
      { icon: DollarSign, value: "$95K", label: "Annual Savings" },
      { icon: Clock, value: "-65%", label: "Admin Time" },
    ],
  },
];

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

const ClientSuccess = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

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

        <div className="max-w-5xl mx-auto">
          {/* Featured Video Testimonial */}
          <div
            className={`grid md:grid-cols-2 gap-6 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden mb-6 transition-all duration-500 ${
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
                "{activeTestimonial.quote}"
              </blockquote>
              
              <div className="mb-6">
                <div className="font-semibold text-foreground text-lg">{activeTestimonial.name}</div>
                <div className="text-sm text-muted-foreground">{activeTestimonial.role}</div>
              </div>
              
              {/* Metrics */}
              <div className="flex gap-6">
                {activeTestimonial.metrics.map((metric) => {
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

          {/* Testimonial Selector */}
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                onClick={() => setActiveIndex(index)}
                className={`text-left p-5 rounded-xl border transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-primary/10 border-primary/30'
                    : 'bg-card/40 border-border/50 hover:border-primary/20 hover:bg-card/60'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${index * 100 + 400}ms` }}
              >
                <Quote className={`w-5 h-5 mb-3 ${activeIndex === index ? 'text-primary' : 'text-muted-foreground/30'}`} />
                <p className="text-sm text-foreground/70 line-clamp-2 mb-3">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-medium text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
