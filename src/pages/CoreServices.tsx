import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ServiceModal from "@/components/ServiceModal";
import CalendlyModal from "@/components/CalendlyModal";
import {
  ServicesHero,
  ServicesGrid,
  TestimonialsSection,
  ProcessSection,
  type Service,
} from "@/components/sections/services";

const services: Service[] = [
  {
    title: "SEO",
    description:
      "We use proprietary keyword gap analysis and AI content optimization to rank your service pages in the top 3 positions within 4-6 months. Perfect for B2B service companies ready to scale organic lead generation.",
    features: ["Technical SEO Audits", "Keyword Research", "Content Optimization", "Link Building"],
    projects: [
      {
        title: "E-commerce SEO Overhaul",
        description: "Increased organic traffic by 340% for a retail client in 6 months.",
        image: "/placeholder.svg",
      },
      {
        title: "B2B Lead Generation",
        description: "Ranked 15 high-value keywords on page 1 for a SaaS company.",
        image: "/placeholder.svg",
      },
      {
        title: "Local SEO Campaign",
        description: "Dominated local search results for a multi-location service business.",
        image: "/placeholder.svg",
      },
      {
        title: "Content Strategy",
        description: "Built a content hub that generates 50K monthly organic visitors.",
        image: "/placeholder.svg",
      },
    ],
  },
  {
    title: "Web Development",
    description:
      "We build conversion-optimized websites using React/Next.js that load in under 2 seconds and convert 35% better than industry averages. Each project includes mobile-first design, SEO foundation, and 6 months of performance monitoring.",
    features: ["Custom Websites", "Landing Pages", "E-commerce", "Web Applications"],
    projects: [
      {
        title: "SaaS Platform Rebuild",
        description: "Redesigned platform that reduced bounce rate by 45%.",
        image: "/placeholder.svg",
      },
      {
        title: "E-commerce Store",
        description: "Built a high-converting store with 2.5x improvement in sales.",
        image: "/placeholder.svg",
      },
      {
        title: "Corporate Website",
        description: "Modern website with CMS that increased inquiries by 80%.",
        image: "/placeholder.svg",
      },
      {
        title: "Web Application",
        description: "Custom dashboard that streamlined client operations.",
        image: "/placeholder.svg",
      },
    ],
  },
  {
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across Google Ads, Meta, and LinkedIn that generate qualified leads at 60% lower cost than traditional agencies. Real-time dashboard tracking and weekly optimization calls included.",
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
      {
        title: "Retargeting Strategy",
        description: "Recovered 35% of abandoned carts through smart retargeting.",
        image: "/placeholder.svg",
      },
      {
        title: "Social Media Growth",
        description: "Grew social following by 10x with engaged audience.",
        image: "/placeholder.svg",
      },
    ],
  },
  {
    title: "AI Powered Automations",
    description:
      "Custom AI workflows that handle repetitive tasks automatically—from lead qualification to customer onboarding to data entry. Save 15-20 hours per employee per week while eliminating human error.",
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
      {
        title: "Data Entry Automation",
        description: "Eliminated manual data entry saving 100+ hours monthly.",
        image: "/placeholder.svg",
      },
      {
        title: "Support Automation",
        description: "AI chatbot handling 70% of support tickets autonomously.",
        image: "/placeholder.svg",
      },
    ],
  },
  {
    title: "Integrated Solutions",
    description:
      "Connect all your tools into one unified system where data flows automatically between your CRM, marketing platform, website, and analytics. Get a single source of truth for your business metrics.",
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
      {
        title: "Marketing Automation",
        description: "Unified marketing stack that increased efficiency by 60%.",
        image: "/placeholder.svg",
      },
      {
        title: "Data Pipeline",
        description: "Custom data pipeline processing 1M+ records daily.",
        image: "/placeholder.svg",
      },
    ],
  },
  {
    title: "Custom Solutions",
    description:
      "Unique challenges need unique solutions. We design and build bespoke automation systems, custom web applications, and specialized integrations that solve problems off-the-shelf software can't touch.",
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
      {
        title: "Custom Integration",
        description: "Connected legacy systems with modern tools seamlessly.",
        image: "/placeholder.svg",
      },
      {
        title: "Bespoke Application",
        description: "Created tailored solution for unique business requirements.",
        image: "/placeholder.svg",
      },
    ],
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
    <div className="min-h-screen bg-background">
      <Navigation />

      <ServicesHero onOpenCalendly={() => setIsCalendlyOpen(true)} />
      <ServicesGrid services={services} onSelectService={setSelectedService} />
      <TestimonialsSection testimonials={testimonials} />
      <ProcessSection />

      <Footer />

      <ServiceModal isOpen={!!selectedService} onClose={() => setSelectedService(null)} service={selectedService} />
      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </div>
  );
};

export default CoreServices;
