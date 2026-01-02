import { useState } from "react";
import { Navigation, Footer, CalendlyModal } from "@/components/shared";
import ServiceModal from "@/components/ServiceModal";
import {
  ServicesHero,
  ServicesGrid,
  TestimonialsSection,
  ProcessSection,
  TrustReliabilitySection,
  type Service,
} from "@/components/sections/services";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navigation />

      <ServicesHero onOpenCalendly={() => setIsCalendlyOpen(true)} />
      
      {/* Intro section with subtle gradient background */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              Scalgent delivers automation-first solutions supported by development, marketing, and integrated systems. 
              Each service is designed to work together to solve operational challenges and support long-term growth.
            </p>
          </motion.div>
        </div>
      </section>

      <ServicesGrid services={services} onSelectService={setSelectedService} />
      
      {/* FAST Methodology Section - Redesigned for visual continuity */}
      <section className="py-32 md:py-48 relative overflow-hidden border-y border-border/30">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-secondary/[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mb-24">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6 tracking-tight"
            >
              The <span className="gradient-text">FAST</span> approach.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Our battle-tested framework for transforming operational friction into scalable systems.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {[
              { letter: "F", title: "Find", desc: "Identify bottlenecks and friction points in your current workflows." },
              { letter: "A", title: "Automate", desc: "Replace manual, repetitive work with intelligent AI and system flows." },
              { letter: "S", title: "Scale", desc: "Increase capacity and output without increasing headcount or friction." },
              { letter: "T", title: "Thrive", desc: "Sustainable long-term growth with stable and resilient operations." },
            ].map((item, idx) => (
              <motion.div 
                key={item.letter}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 + 0.2 }}
                className="relative group h-full"
              >
                <div className="text-6xl md:text-8xl font-black text-primary/5 absolute -top-10 -left-6 group-hover:text-primary/10 transition-colors pointer-events-none">
                  {item.letter}
                </div>
                <div className="relative pt-6">
                   <div className="w-12 h-1 bg-gradient-to-r from-primary to-transparent mb-6" />
                   <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                   <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      
      <TrustReliabilitySection />

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/[0.02]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Ready to scale with clarity?</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 font-light">
              Our goal is to understand your business first. Schedule a strategy session to explore how we can support your long-term growth.
            </p>
            <Button size="lg" className="h-14 px-10 rounded-xl text-lg shadow-xl shadow-primary/10 hover:shadow-2xl transition-all" onClick={() => setIsCalendlyOpen(true)}>
              Schedule 30-min consultation
            </Button>
          </motion.div>
        </div>
      </section>

      <TestimonialsSection testimonials={testimonials} />

      <Footer />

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
