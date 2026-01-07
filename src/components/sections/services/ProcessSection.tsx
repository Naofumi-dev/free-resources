

// Visual art components for each step
const DataGatheringArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="60" r="20" fill="url(#dataGradient)" />
    <circle
      cx="100"
      cy="60"
      r="28"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="1"
      strokeDasharray="4 4"
    />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = 100 + Math.cos(angle) * 50;
      const y = 60 + Math.sin(angle) * 40;
      return (
        <g key={i}>
          <line x1={x} y1={y} x2="100" y2="60" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.3" />
          <circle cx={x} cy={y} r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
        </g>
      );
    })}
  </svg>
);

const SystemDesignArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="designGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.7" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    <g>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line
          key={`v${i}`}
          x1={20 + i * 20}
          y1="10"
          x2={20 + i * 20}
          y2="110"
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={`h${i}`}
          x1="20"
          y1={10 + i * 20}
          x2="180"
          y2={10 + i * 20}
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
      ))}
    </g>
    <g>
      <rect x="40" y="25" width="50" height="30" fill="hsl(var(--primary))" fillOpacity="0.1" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
      <circle cx="65" cy="40" r="4" fill="hsl(var(--primary))" />
    </g>
    <g>
      <rect x="110" y="25" width="50" height="30" fill="hsl(var(--secondary))" fillOpacity="0.1" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
      <circle cx="135" cy="40" r="4" fill="hsl(var(--secondary))" />
    </g>
    <g>
      <rect x="75" y="70" width="50" height="30" fill="url(#designGradient)" fillOpacity="0.3" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
      <circle cx="100" cy="85" r="4" fill="hsl(var(--primary))" />
    </g>
    <path d="M65 55 L65 65 L100 65 L100 70" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity="0.8" />
    <path d="M135 55 L135 65 L100 65" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity="0.8" />
  </svg>
);

const DevelopmentArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="devGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" />
      </linearGradient>
    </defs>
    <rect x="30" y="15" width="140" height="90" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" rx="6" />
    <circle cx="45" cy="28" r="4" fill="hsl(var(--secondary))" fillOpacity="0.8" />
    <circle cx="58" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
    <circle cx="71" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.4" />
    <rect x="45" y="45" width="60" height="3" fill="hsl(var(--primary))" fillOpacity="0.7" rx="1" />
    <rect x="55" y="55" width="80" height="3" fill="hsl(var(--primary))" fillOpacity="0.5" rx="1" />
    <rect x="55" y="65" width="45" height="3" fill="hsl(var(--secondary))" fillOpacity="0.6" rx="1" />
    <rect x="55" y="75" width="70" height="3" fill="hsl(var(--primary))" fillOpacity="0.4" rx="1" />
    <rect x="45" y="85" width="40" height="3" fill="url(#devGradient)" fillOpacity="0.8" rx="1" />
  </svg>
);

const OptimizationArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="optGradient" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    <line x1="30" y1="90" x2="30" y2="15" stroke="hsl(var(--border))" strokeWidth="1" />
    <line x1="30" y1="90" x2="175" y2="90" stroke="hsl(var(--border))" strokeWidth="1" />
    <path d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
    <path d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20 L170 90 L30 90 Z" fill="url(#optGradient)" />
    <circle cx="70" cy="70" r="4" fill="hsl(var(--primary))" />
    <circle cx="110" cy="40" r="4" fill="hsl(var(--primary))" />
    <circle cx="150" cy="25" r="4" fill="hsl(var(--secondary))" />
  </svg>
);

const DeploymentArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full overflow-visible">
    <defs>
      <linearGradient id="launchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" />
      </linearGradient>
    </defs>
    <g transform="translate(55, 60)">
      <ellipse cx="12" cy="0" rx="20" ry="10" fill="url(#launchGradient)" />
      <path d="M32 0 L42 0 Q48 0 42 -3 L32 -6 L32 6 L42 3 Q48 0 42 0" fill="hsl(var(--primary))" />
      <circle cx="20" cy="0" r="5" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1" />
      <path d="M-5 -10 L5 -10 L8 -6 L-2 -6 Z" fill="hsl(var(--secondary))" />
      <path d="M-5 10 L5 10 L8 6 L-2 6 Z" fill="hsl(var(--secondary))" />
      <rect x="-8" y="-8" width="8" height="16" fill="hsl(var(--primary))" fillOpacity="0.8" rx="2" />
    </g>
  </svg>
);

interface ProcessStep {
  illustration: React.ComponentType;
  number: string;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    illustration: DataGatheringArt,
    number: "01",
    title: "Business Analysis",
    description: "Review processes to identify automation opportunities.",
  },
  {
    illustration: SystemDesignArt,
    number: "02",
    title: "System Design",
    description: "Develop strategic roadmap for optimal architecture.",
  },
  {
    illustration: DevelopmentArt,
    number: "03",
    title: "Development",
    description: "Build custom automation systems with precision.",
  },
  {
    illustration: OptimizationArt,
    number: "04",
    title: "Optimization",
    description: "Fine-tune performance and train teams on workflows.",
  },
  {
    illustration: DeploymentArt,
    number: "05",
    title: "Deployment",
    description: "Launch with ongoing monitoring for reliable operation.",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Our Process</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">AI-Powered Operations</span> Are Built
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured 5-step process for reliable implementation
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {processSteps.map((step, index) => (
            <div key={step.title} className="text-center relative">
              <div className="mb-6 flex items-center justify-center w-full h-24 bg-transparent">
                <div className="w-32 h-full">
                  <step.illustration />
                </div>
              </div>
              <div className="text-sm font-bold text-primary mb-2">{step.number}</div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

              {/* Connector line */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-border/50" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
