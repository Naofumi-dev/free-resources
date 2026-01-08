import { Navigation, Footer, CalendlyModal, ScrollNavigation, type NavItem } from "@/components/shared";
import ServiceModal from "@/components/ServiceModal";
import {
  ServicesHero,
  ServicesGrid,
  TestimonialsSection,
  ProcessSection,
  TrustReliabilitySection,
  FastMethodology,
  type Service,
} from "@/components/sections/services";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Home, LayoutGrid, Rocket, Settings, BarChart3, ShieldCheck, Mail } from "lucide-react";
import { useState } from "react";
import GlobalOutcomesStats from "@/components/sections/services/GlobalOutcomesStats";

const sideNavItems: NavItem[] = [
  { id: "hero", icon: Home, label: "Services" },
  { id: "grid", icon: LayoutGrid, label: "Our Services" },
  { id: "fast", icon: Rocket, label: "FAST Approach" },
  { id: "process", icon: Settings, label: "Process" },
  { id: "outcomes", icon: BarChart3, label: "Measured Outcomes" },
  { id: "trust", icon: ShieldCheck, label: "Trust & Reliability" },
  { id: "contact", icon: Mail, label: "Contact" },
];

const services: Service[] = [
  {
    title: "AI Powered Automations",
    description: "Custom AI workflows that handle repetitive tasks automatically—from lead qualification to customer onboarding. Save 15-20 hours per employee per week while eliminating human error.",
    features: ["Workflow Automation", "AI Chatbots", "Lead Scoring", "Process Optimization"],
    projects: [
      {
        title: "Customer Onboarding",
        description: "Reduced onboarding time from 6 hours to 45 minutes.",
        image: "/placeholder.svg",
      },
      {
        title: "Lead Qualification Bot",
        description: "AI that qualifies leads 24/7 with 95% accuracy.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "Our automation-first approach serves as the foundation for all our operational improvements.",
  },
  {
    title: "Web Development",
    description: "High-performance, conversion-optimized websites built with React and Next.js that load in under 2 seconds and convert at least 35% better than industry averages.",
    features: ["Custom Websites", "Landing Pages", "E-commerce", "Web Applications"],
    projects: [
      {
        title: "SaaS Platform Rebuild",
        description: "Redesigned platform that reduced bounce rate by 45%.",
        image: "/placeholder.svg",
      },
      {
        title: "Corporate Website",
        description: "Modern website with CMS that increased inquiries by 80%.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "Your website is the digital hub where your automated systems and marketing efforts converge.",
  },
  {
    title: "Digital Marketing",
    description: "Data-driven multi-channel campaigns designed to generate qualified leads at 60% lower cost than traditional agencies, with full transparency and real-time tracking.",
    features: ["Paid Advertising", "Social Media", "Email Marketing", "Analytics & Reporting"],
    projects: [
      {
        title: "Lead Gen Campaign",
        description: "Generated 500+ qualified leads per month at $12 CPL.",
        image: "/placeholder.svg",
      },
      {
        title: "Brand Awareness",
        description: "Increased brand recognition by 200% in target market.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "We align your marketing with your operations to ensure lead quality and sales efficiency.",
  },
  {
    title: "Integrated Solutions",
    description: "Unifying your technical stack to ensure data flows seamlessly between your CRM, marketing platforms, and internal tools for a single source of truth.",
    features: ["Multi-Channel Strategy", "Unified Analytics", "Cross-Platform Integration", "Holistic Optimization"],
    projects: [
      {
        title: "CRM Integration",
        description: "Connected 12 tools into unified system with real-time sync.",
        image: "/placeholder.svg",
      },
      {
        title: "Analytics Dashboard",
        description: "Single dashboard showing all business metrics live.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "Integration ensures that your growth is supported by a stable and scalable technical backbone.",
  },
  {
    title: "Strategic Operations",
    description: "Holistic operational consulting to identify bottlenecks and design long-term roadmaps for sustainable, automated business growth and maturity.",
    features: ["Operational Audits", "Growth Roadmapping", "Efficiency Consulting", "Technology Strategy"],
    projects: [
      {
        title: "Operational Overhaul",
        description: "Streamlined multi-department workflows for a global firm.",
        image: "/placeholder.svg",
      },
      {
        title: "Scale Roadmap",
        description: "Designed 24-month automation strategy for a growth-stage SaaS.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "Strategic oversight ensures that every implementation serves your long-term business goals.",
  },
  {
    title: "Custom Solutions",
    description: "Bespoke automation systems and specialized software designed to solve unique operational challenges that off-the-shelf software can't address.",
    features: ["Custom Development", "Bespoke Automations", "Specialized Integrations", "Unique Workflows"],
    projects: [
      {
        title: "Industry-Specific Tool",
        description: "Built custom software that became client's competitive edge.",
        image: "/placeholder.svg",
      },
      {
        title: "Proprietary System",
        description: "Developed unique automation system saving $500K annually.",
        image: "/placeholder.svg",
      },
    ],
    partnershipNote: "We build the custom tools needed to maintain your competitive advantage as you scale.",
  },
];

const testimonials = [
  {
    quote:
      "Scalgent's automation cut our customer onboarding time from 6 hours to 45 minutes. That's not an exaggeration—we tracked every step. The ROI paid for itself in the first month.",
    name: "Sarah Chen",
    title: "COO, TechFlow Solutions",
    badge: "40% Cost Reduction",
  },
  {
    quote:
      "We went from page 3 to position 2 for our main keyword in 5 months. More importantly, our organic leads tripled and they're higher quality than our paid traffic ever was.",
    name: "Marcus Rodriguez",
    title: "Founder, GrowthMetrics",
    badge: "3x Organic Leads",
  },
  {
    quote:
      "The custom dashboard they built shows our entire business at a glance—sales, marketing, operations, all in real-time. We make decisions in minutes that used to take days of manual reporting.",
    name: "Jennifer Watts",
    title: "VP of Operations, Summit Financial",
    badge: "15hrs/week Saved",
  },
];

const CoreServices = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navigation isPastHero={isPastHero} />
      
      <ScrollNavigation 
        items={sideNavItems} 
        onScroll={setIsPastHero}
      />

      <section id="hero">
        <ServicesHero onOpenCalendly={() => setIsCalendlyOpen(true)} />
      </section>
      
      {/* Intro section with subtle gradient background */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-5xl mx-auto"
          >
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              Scalgent delivers automation-first solutions supported by development, marketing, and integrated systems. 
              Each service is designed to work together to solve operational challenges and support long-term growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="grid">
        <ServicesGrid services={services} onSelectService={setSelectedService} />
      </section>
      
      <section id="fast">
        <FastMethodology />
      </section>

      <section id="process">
        <ProcessSection />
      </section>

      <section id="outcomes">
        <GlobalOutcomesStats />
      </section>
      
      <section id="trust">
        <TrustReliabilitySection />
      </section>


      <section id="contact">
        <Footer />
      </section>
      

      <ServiceModal 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        onOpenCalendly={() => setIsCalendlyOpen(true)}
        service={selectedService} 
      />
      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </div>
  );
};

export default CoreServices;
