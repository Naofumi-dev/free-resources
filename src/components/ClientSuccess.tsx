import { useEffect, useRef, useState } from "react";

const metrics = [
  { label: "Response Time", value: 85, suffix: "%", prefix: "-", trend: "down" },
  { label: "Conversion Rate", value: 156, suffix: "%", prefix: "+", trend: "up" },
  { label: "Manual Work", value: 60, suffix: "%", prefix: "-", trend: "down" },
  { label: "Reliability", value: 99.9, suffix: "%", prefix: "", trend: "stable" },
];

const chartData = [
  { month: "Jan", before: 35, after: 45 },
  { month: "Feb", before: 38, after: 52 },
  { month: "Mar", before: 42, after: 61 },
  { month: "Apr", before: 40, after: 72 },
  { month: "May", before: 45, after: 85 },
  { month: "Jun", before: 48, after: 95 },
];

const AnimatedNumber = ({ value, suffix, prefix, isVisible }: { value: number; suffix: string; prefix: string; isVisible: boolean }) => {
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
      {prefix}{value % 1 !== 0 ? displayValue.toFixed(1) : Math.floor(displayValue)}{suffix}
    </span>
  );
};

// Analytics chart SVG component
const AnalyticsChart = ({ isVisible }: { isVisible: boolean }) => {
  const maxValue = 100;
  const chartHeight = 120;
  const chartWidth = 280;
  const padding = 20;
  
  const getY = (value: number) => chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2);
  const getX = (index: number) => padding + (index / (chartData.length - 1)) * (chartWidth - padding * 2);

  const beforePath = chartData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.before)}`).join(' ');
  const afterPath = chartData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.after)}`).join(' ');
  
  const afterAreaPath = `${afterPath} L ${getX(chartData.length - 1)} ${chartHeight - padding} L ${getX(0)} ${chartHeight - padding} Z`;

  return (
    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
      <defs>
        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--secondary))" />
        </linearGradient>
      </defs>
      
      {/* Grid lines */}
      {[0, 25, 50, 75, 100].map((val) => (
        <line
          key={val}
          x1={padding}
          y1={getY(val)}
          x2={chartWidth - padding}
          y2={getY(val)}
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
          strokeDasharray="4 4"
        />
      ))}
      
      {/* Area fill */}
      <path
        d={afterAreaPath}
        fill="url(#areaGradient)"
        className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Before line (muted) */}
      <path
        d={beforePath}
        fill="none"
        stroke="hsl(var(--muted-foreground))"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeOpacity="0.4"
        className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ strokeDashoffset: isVisible ? 0 : 300 }}
      />
      
      {/* After line (primary) */}
      <path
        d={afterPath}
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="300"
        className="transition-all duration-1500"
        style={{ strokeDashoffset: isVisible ? 0 : 300 }}
      />
      
      {/* Data points */}
      {chartData.map((d, i) => (
        <g key={i}>
          <circle
            cx={getX(i)}
            cy={getY(d.after)}
            r="4"
            fill="hsl(var(--background))"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            className={`transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDelay: `${i * 100 + 500}ms` }}
          />
        </g>
      ))}
      
      {/* Month labels */}
      {chartData.map((d, i) => (
        <text
          key={d.month}
          x={getX(i)}
          y={chartHeight - 5}
          textAnchor="middle"
          className="text-[8px] fill-muted-foreground"
        >
          {d.month}
        </text>
      ))}
    </svg>
  );
};

// Circular progress indicator
const CircularProgress = ({ value, label, isVisible }: { value: number; label: string; isVisible: boolean }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (isVisible ? (value / 100) * circumference : 0);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="6"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#circleGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1500 ease-out"
          />
          <defs>
            <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-foreground">{isVisible ? value : 0}%</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground mt-2 text-center">{label}</span>
    </div>
  );
};

// Mini bar chart
const MiniBarChart = ({ isVisible }: { isVisible: boolean }) => {
  const bars = [65, 78, 52, 89, 72, 95, 68, 82];
  
  return (
    <div className="flex items-end gap-1 h-16">
      {bars.map((height, i) => (
        <div
          key={i}
          className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t transition-all duration-700 ease-out"
          style={{
            height: isVisible ? `${height}%` : '0%',
            transitionDelay: `${i * 50}ms`,
          }}
        />
      ))}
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

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-12 bg-muted/30 overflow-hidden w-full">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Results</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Operational improvements achieved through AI-powered systems
          </p>
        </div>

        {/* Main Analytics Dashboard */}
        <div className="max-w-5xl mx-auto">
          {/* Top metrics row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={`relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 transition-all duration-500 hover:border-primary/30 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">{metric.label}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    metric.trend === 'up' ? 'bg-green-500' : 
                    metric.trend === 'down' ? 'bg-primary' : 'bg-secondary'
                  }`} />
                </div>
                <div className={`text-2xl md:text-3xl font-bold ${
                  metric.trend === 'up' ? 'text-green-500' : 'text-primary'
                }`}>
                  <AnimatedNumber value={metric.value} suffix={metric.suffix} prefix={metric.prefix} isVisible={isVisible} />
                </div>
              </div>
            ))}
          </div>

          {/* Main chart area */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Line Chart */}
            <div className="md:col-span-2 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Performance Growth</h3>
                  <p className="text-xs text-muted-foreground">Before vs After Implementation</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-muted-foreground/40 rounded" style={{ borderStyle: 'dashed' }} />
                    <span className="text-muted-foreground">Before</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-gradient-to-r from-primary to-secondary rounded" />
                    <span className="text-muted-foreground">After</span>
                  </div>
                </div>
              </div>
              <div className="h-32">
                <AnalyticsChart isVisible={isVisible} />
              </div>
            </div>

            {/* Side stats */}
            <div className="space-y-4">
              {/* Circular progress */}
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 flex items-center justify-center">
                <CircularProgress value={96} label="Client Satisfaction" isVisible={isVisible} />
              </div>
              
              {/* Mini bar chart */}
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground">Weekly Activity</span>
                  <span className="text-xs font-semibold text-primary">+24%</span>
                </div>
                <MiniBarChart isVisible={isVisible} />
              </div>
            </div>
          </div>

          {/* Bottom stats row */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className={`bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '600ms' }}>
              <div className="text-2xl font-bold text-foreground mb-1">127+</div>
              <div className="text-xs text-muted-foreground">Businesses Automated</div>
            </div>
            <div className={`bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '700ms' }}>
              <div className="text-2xl font-bold text-foreground mb-1">$12M+</div>
              <div className="text-xs text-muted-foreground">Client Cost Savings</div>
            </div>
            <div className={`bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '800ms' }}>
              <div className="text-2xl font-bold text-foreground mb-1">50K+</div>
              <div className="text-xs text-muted-foreground">Hours Saved Monthly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
