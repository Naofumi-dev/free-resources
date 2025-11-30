import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";

const detailedServices = [
  {
    icon: Zap,
    title: "AI Automations",
    items: [
      "Automated lead capture and qualification",
      "Smart task routing and assignment",
      "Intelligent follow-up sequences",
      "Document processing and data entry",
      "Cross-platform workflow integration"
    ]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    items: [
      "Social media automation flows",
      "Content scheduling systems",
      "Ad campaign management",
      "Email marketing automation",
      "Analytics dashboard setup"
    ]
  },
  {
    icon: Filter,
    title: "Funnel Building",
    items: [
      "High-converting landing pages",
      "Multi-step lead nurturing",
      "A/B testing frameworks",
      "Abandoned cart recovery",
      "Upsell and cross-sell automation"
    ]
  },
  {
    icon: Globe,
    title: "Website Creation",
    items: [
      "Fast, modern web design",
      "Mobile-responsive layouts",
      "SEO optimization",
      "Integration-ready architecture",
      "Performance optimization"
    ]
  },
  {
    icon: Database,
    title: "CRM Setup",
    items: [
      "Custom pipeline design",
      "Smart lead routing",
      "Activity tracking dashboards",
      "Automated reporting",
      "Team collaboration tools"
    ]
  },
  {
    icon: FileText,
    title: "SOP Refinement",
    items: [
      "Process documentation",
      "Role clarity definition",
      "Training material creation",
      "Workflow optimization",
      "Quality control systems"
    ]
  }
];

const DetailedServices = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What's <span className="gradient-text">Included</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Deep dive into each service offering
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {detailedServices.map((service, index) => (
            <AccordionItem 
              key={service.title} 
              value={`item-${index}`}
              className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-all"
            >
              <AccordionTrigger className="px-6 py-4 hover:no-underline group">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 group-hover:from-electric-blue/20 group-hover:to-warm-pink/20 transition-all">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xl font-bold">{service.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <ul className="space-y-3 ml-14">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-electric-blue to-warm-pink mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default DetailedServices;
