import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const services = [
  {
    icon: Zap,
    title: "Automated Operations",
    description: "Reduce manual workload and improve consistency across all business processes.",
    style: "workflow"
  },
  {
    icon: TrendingUp,
    title: "Scalable Marketing Systems",
    description: "Run campaigns and follow-ups automatically with intelligent targeting.",
    style: "marketing"
  },
  {
    icon: Filter,
    title: "High-Performance Funnels",
    description: "Convert leads more efficiently with intelligent routing and nurturing.",
    style: "funnel"
  },
  {
    icon: Globe,
    title: "Modern Websites",
    description: "Built to support automation, conversion, and seamless integrations.",
    style: "website"
  },
  {
    icon: Database,
    title: "Connected CRM Systems",
    description: "Centralize data and streamline workflows across all customer touchpoints.",
    style: "crm"
  },
  {
    icon: FileText,
    title: "Operational Clarity",
    description: "Documented processes that scale with growth and ensure consistency.",
    style: "docs"
  }
];

// Workflow card - n8n style nodes
const WorkflowCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 200 150">
      <rect x="10" y="30" width="40" height="25" rx="4" className="fill-primary" />
      <rect x="80" y="20" width="40" height="25" rx="4" className="fill-primary" />
      <rect x="80" y="55" width="40" height="25" rx="4" className="fill-secondary" />
      <rect x="150" y="40" width="40" height="25" rx="4" className="fill-primary" />
      <line x1="50" y1="42" x2="80" y2="32" className="stroke-primary stroke-2" />
      <line x1="50" y1="42" x2="80" y2="67" className="stroke-primary stroke-2" />
      <line x1="120" y1="32" x2="150" y2="52" className="stroke-primary stroke-2" />
      <line x1="120" y1="67" x2="150" y2="52" className="stroke-secondary stroke-2" />
      <circle cx="50" cy="42" r="3" className="fill-primary" />
      <circle cx="150" cy="52" r="3" className="fill-primary" />
    </svg>
  </div>
);

// Marketing card - chart/analytics style
const MarketingCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 200 150">
      <path d="M20 120 L60 90 L100 100 L140 60 L180 40" className="stroke-primary stroke-2 fill-none" />
      <circle cx="60" cy="90" r="4" className="fill-primary" />
      <circle cx="100" cy="100" r="4" className="fill-primary" />
      <circle cx="140" cy="60" r="4" className="fill-secondary" />
      <circle cx="180" cy="40" r="4" className="fill-primary" />
      <rect x="30" y="110" width="8" height="20" className="fill-primary/50" />
      <rect x="50" y="100" width="8" height="30" className="fill-primary/60" />
      <rect x="70" y="85" width="8" height="45" className="fill-primary/70" />
      <rect x="90" y="70" width="8" height="60" className="fill-secondary/70" />
    </svg>
  </div>
);

// Funnel card - funnel shape
const FunnelCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 200 150">
      <path d="M40 30 L160 30 L130 70 L130 120 L70 120 L70 70 Z" className="fill-primary/30 stroke-primary stroke-2" />
      <line x1="50" y1="45" x2="150" y2="45" className="stroke-primary/50 stroke-1" />
      <line x1="60" y1="60" x2="140" y2="60" className="stroke-secondary/50 stroke-1" />
      <line x1="70" y1="90" x2="130" y2="90" className="stroke-primary/50 stroke-1" />
    </svg>
  </div>
);

// Website card - browser mockup
const WebsiteCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden p-4">
    <div className="w-full h-full border-2 border-primary rounded-lg overflow-hidden">
      <div className="h-6 bg-primary/30 flex items-center gap-1.5 px-2">
        <div className="w-2 h-2 rounded-full bg-secondary" />
        <div className="w-2 h-2 rounded-full bg-primary/50" />
        <div className="w-2 h-2 rounded-full bg-primary/50" />
      </div>
      <div className="p-2 space-y-2">
        <div className="h-3 bg-primary/20 rounded w-1/2" />
        <div className="h-2 bg-primary/10 rounded w-3/4" />
        <div className="h-2 bg-primary/10 rounded w-2/3" />
        <div className="h-6 bg-gradient-to-r from-primary/20 to-secondary/20 rounded w-1/3 mt-3" />
      </div>
    </div>
  </div>
);

// CRM card - data grid style
const CRMCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 200 150">
      <rect x="20" y="25" width="160" height="100" rx="4" className="stroke-primary stroke-2 fill-none" />
      <line x1="20" y1="45" x2="180" y2="45" className="stroke-primary stroke-1" />
      <line x1="70" y1="25" x2="70" y2="125" className="stroke-primary/50 stroke-1" />
      <line x1="130" y1="25" x2="130" y2="125" className="stroke-primary/50 stroke-1" />
      <circle cx="45" cy="65" r="8" className="fill-primary/30" />
      <circle cx="45" cy="95" r="8" className="fill-secondary/30" />
      <rect x="80" y="60" width="35" height="10" rx="2" className="fill-primary/20" />
      <rect x="80" y="90" width="35" height="10" rx="2" className="fill-primary/20" />
      <rect x="140" y="60" width="25" height="10" rx="2" className="fill-secondary/20" />
      <rect x="140" y="90" width="25" height="10" rx="2" className="fill-primary/20" />
    </svg>
  </div>
);

// Docs card - document style
const DocsCard = () => (
  <div className="absolute inset-0 opacity-10 overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 200 150">
      <rect x="50" y="15" width="100" height="120" rx="4" className="stroke-primary stroke-2 fill-none" />
      <line x1="65" y1="35" x2="135" y2="35" className="stroke-primary stroke-2" />
      <line x1="65" y1="50" x2="135" y2="50" className="stroke-primary/50 stroke-1" />
      <line x1="65" y1="60" x2="120" y2="60" className="stroke-primary/50 stroke-1" />
      <line x1="65" y1="70" x2="130" y2="70" className="stroke-primary/50 stroke-1" />
      <line x1="65" y1="85" x2="135" y2="85" className="stroke-secondary stroke-2" />
      <line x1="65" y1="100" x2="115" y2="100" className="stroke-primary/50 stroke-1" />
      <line x1="65" y1="110" x2="125" y2="110" className="stroke-primary/50 stroke-1" />
    </svg>
  </div>
);

const getCardBackground = (style: string) => {
  switch (style) {
    case "workflow": return <WorkflowCard />;
    case "marketing": return <MarketingCard />;
    case "funnel": return <FunnelCard />;
    case "website": return <WebsiteCard />;
    case "crm": return <CRMCard />;
    case "docs": return <DocsCard />;
    default: return null;
  }
};

const Services = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden" id="services">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="gradient-text">AI-Powered Operations</span> Enable
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Business capabilities that drive efficiency and growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-glow bg-card p-8 rounded-2xl border border-border/50 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {getCardBackground(service.style)}
              <div className="relative z-10">
                <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
