import { useEffect, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Phone,
  FileSearch,
  Settings,
  Rocket,
  CheckCircle,
  Quote,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import ServiceModal from "@/components/ServiceModal";
import CalendlyModal from "@/components/CalendlyModal";
import AnimatedCurves from "@/components/AnimatedCurves";

const services = [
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

const heroChecklist = [
  "No obligation, no pressure",
  "30-minute strategy session",
  "Custom roadmap included",
  "Same-day response",
];

const processSteps = [
  {
    icon: Phone,
    number: "01",
    title: "Data Gathering",
    description:
      "We analyze your current systems, workflows, and goals to understand where automation can make the biggest impact.",
  },
  {
    icon: FileSearch,
    number: "02",
    title: "System Planning",
    description: "Our team designs a comprehensive blueprint tailored to your specific needs and objectives.",
  },
  {
    icon: Settings,
    number: "03",
    title: "Development",
    description: "We build and integrate your custom solutions with precision and attention to detail.",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Optimization & Training",
    description:
      "Fine-tuning for peak performance while ensuring your team is fully equipped to manage the new systems.",
  },
  {
    icon: Rocket,
    number: "05",
    title: "Deployment",
    description: "Launch with confidence and ongoing support to ensure long-term success.",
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

// Fade in on scroll hook
const useFadeInOnScroll = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const CoreServices = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const socialProofRef = useFadeInOnScroll();

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-background relative overflow-hidden">
        <AnimatedCurves />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              We build intelligent automation systems that cut operational costs by{" "}
              <span className="gradient-text">40%</span> while scaling your revenue — without hiring more staff
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Comprehensive solutions combining AI automation, web development, SEO, and digital marketing to transform
              growing businesses into industry leaders
            </p>

            <Button size="lg" className="mb-8" onClick={() => setIsCalendlyOpen(true)}>
              Schedule Your Free Consultation
            </Button>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {heroChecklist.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground text-start">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="gradient-text">Core Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Six comprehensive solutions designed to transform every aspect of your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col group cursor-pointer p-8"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedService(service)}
              >
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5 text-sm">{service.description}</p>

                <ul className="space-y-2 mb-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <span className="text-primary font-medium mt-auto group-hover:underline">View more →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div
            ref={socialProofRef.ref}
            className={`transition-all duration-700 ${socialProofRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Trusted by <span className="gradient-text">Forward-Thinking</span> Businesses
              </h2>
            </div>

            {/* Desktop Testimonials Grid */}
            <div className="hidden md:grid md:grid-cols-3 gap-6 mb-12">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-2xl border border-border/50 flex flex-col"
                  style={{
                    transitionDelay: `${index * 150}ms`,
                    opacity: socialProofRef.isVisible ? 1 : 0,
                    transform: socialProofRef.isVisible ? "translateY(0)" : "translateY(20px)",
                    transition: "all 0.5s ease-out",
                  }}
                >
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow italic">"{testimonial.quote}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                    </div>
                    <div className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
                      {testimonial.badge}
                    </div>
                  </div>
                  {/* Placeholder for client logo */}
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                      Client Logo
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Testimonials Carousel */}
            <div className="md:hidden mb-12">
              <div className="relative">
                <div className="bg-card p-6 rounded-2xl border border-border/50">
                  <Quote className="w-8 h-8 text-primary/20 mb-4" />
                  <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm">
                    "{testimonials[currentTestimonial].quote}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-foreground text-sm">{testimonials[currentTestimonial].name}</div>
                      <div className="text-xs text-muted-foreground">{testimonials[currentTestimonial].title}</div>
                    </div>
                    <div className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-full">
                      {testimonials[currentTestimonial].badge}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-4 mt-6">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <p className="text-center text-muted-foreground mb-8">
              Join <span className="font-semibold text-foreground">127+</span> companies that have transformed their
              operations with Scalgent
            </p>

            {/* Scrolling Logo Bar */}
            <div className="overflow-hidden">
              <div className="flex gap-8 animate-[scroll_20s_linear_infinite]">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 h-12 w-32 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground"
                  >
                    Client Logo {i + 1}
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`dup-${i}`}
                    className="flex-shrink-0 h-12 w-32 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground"
                  >
                    Client Logo {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven 5-step approach to transforming your business operations
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.title} className="text-center relative">
                <div className="mb-4 inline-flex p-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm font-bold text-primary mb-2">{step.number}</div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Service Modal */}
      <ServiceModal isOpen={!!selectedService} onClose={() => setSelectedService(null)} service={selectedService} />

      {/* Calendly Modal */}
      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </div>
  );
};

export default CoreServices;
