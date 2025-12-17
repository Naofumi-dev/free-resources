import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote: "What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metric: { value: "+156%", label: "Conversion Rate" },
  },
  {
    name: "Marcus Thompson",
    role: "Owner, StyleCraft Salon",
    quote: "The automated booking system paid for itself in the first month. No more missed appointments.",
    metric: { value: "-72%", label: "No-Show Rate" },
  },
  {
    name: "Dr. Amanda Rivera",
    role: "Director, Urban Dental Care",
    quote: "Insurance verification used to be a nightmare. Now our staff can focus on patient care instead of paperwork.",
    metric: { value: "$95K", label: "Annual Savings" },
  },
];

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
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Results</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from businesses that modernized their operations
          </p>
        </div>

        {/* Key Stats */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 mb-20">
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

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 transition-all duration-500 hover:border-primary/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              
              <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold gradient-text">{testimonial.metric.value}</div>
                  <div className="text-[10px] text-muted-foreground">{testimonial.metric.label}</div>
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
