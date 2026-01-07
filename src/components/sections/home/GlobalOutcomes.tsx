import { useEffect, useRef, useState } from "react";
import { TrendingUp, Clock, DollarSign, BarChart3, Globe } from "lucide-react";

// Flowing lines background
const FlowBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
    <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
    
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
    </svg>
  </div>
);

const useCountUp = (end: number, isVisible: boolean, duration: number = 2000, prefix: string = '', suffix: string = '') => {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, isVisible, duration]);

  return `${prefix}${count.toLocaleString()}${suffix}`;
};

const StatCard = ({ value, label, sublabel, isVisible, delay }: { value: string; label: string; sublabel: string; isVisible: boolean; delay: number }) => {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const prefix = value.startsWith('$') ? '$' : value.startsWith('+') ? '+' : '';
  const suffix = value.includes('%') ? '%' : value.includes('B') ? 'B+' : '';
  
  const displayValue = useCountUp(numericValue, isVisible, 2000, prefix, suffix);

  return (
    <div
      className={`p-8 rounded-2xl bg-card/40 backdrop-blur-sm border border-border/50 flex flex-col items-center text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">{displayValue}</div>
      <div className="text-base font-semibold text-foreground mb-1">{label}</div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{sublabel}</div>
    </div>
  );
};

const GlobalOutcomes = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: "$757B+", label: "Target Market Size", sublabel: "Global AI Industry 2025" },
    { value: "40%+", label: "Efficiency Gain", sublabel: "Avg Productivity Increase" },
    { value: "39%", label: "Revenue Growth", sublabel: "AI Marketing Adoption" },
    { value: "35%+", label: "Cost Reduction", sublabel: "Operational Expenses" },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden w-full bg-background/50">
      <FlowBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Market Intelligence</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            The <span className="gradient-text">Impact</span> of Automation
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
            Real-world statistics demonstrate how AI and workflow automation are fundamentally 
            restructuring the global business landscape.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <StatCard 
              key={stat.label} 
              {...stat}
              isVisible={isVisible} 
              delay={index * 150} 
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Video Section */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '600ms' }}>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-black group">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/xV-bOHvfbPQ"
                title="What is Workflow Automation?"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground">
              <p className="text-sm font-light italic">
                Visualization of modern workflow automation architectures.
              </p>
              <a 
                href="https://www.youtube.com/@EyeonTech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs hover:text-primary transition-colors flex items-center gap-1.5 font-mono uppercase tracking-widest"
              >
                Credit: Eye on Tech <Globe className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalOutcomes;
