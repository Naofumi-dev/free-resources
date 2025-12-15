import { useEffect, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Phone, FileSearch, Settings, Rocket, CheckCircle, Quote, 
  ChevronLeft, ChevronRight, Cog, DollarSign, TrendingUp, Maximize
} from "lucide-react";
import ServiceModal from "@/components/ServiceModal";

// Service images
import seoImg from "@/assets/services/seo.jpg";
import webDevImg from "@/assets/services/web-dev.jpg";
import digitalMarketingImg from "@/assets/services/digital-marketing.jpg";
import aiAutomationImg from "@/assets/services/ai-automation.jpg";
import integrationImg from "@/assets/services/integration.jpg";
import customSolutionsImg from "@/assets/services/custom-solutions.jpg";

const flowSteps = [
  { icon: Cog, label: "Automate Workflow" },
  { icon: DollarSign, label: "Reduce Cost" },
  { icon: TrendingUp, label: "Revenue Gain" },
  { icon: Maximize, label: "Scale Efficiently" }
];

const services = [
  {
    image: seoImg,
    title: "SEO",
    description: "We use proprietary keyword gap analysis and AI content optimization to rank your service pages in the top 3 positions within 4-6 months. Perfect for B2B service companies ready to scale organic lead generation.",
    features: ["Technical SEO Audits", "Keyword Research", "Content Optimization", "Link Building"],
    projects: [
      { title: "E-commerce SEO Overhaul", description: "Increased organic traffic by 340% for a retail client in 6 months.", image: seoImg },
      { title: "B2B Lead Generation", description: "Ranked 15 high-value keywords on page 1 for a SaaS company.", image: seoImg },
      { title: "Local SEO Campaign", description: "Dominated local search results for a multi-location service business.", image: seoImg },
      { title: "Content Strategy", description: "Built a content hub that generates 50K monthly organic visitors.", image: seoImg }
    ]
  },
  {
    image: webDevImg,
    title: "Web Development",
    description: "We build conversion-optimized websites using React/Next.js that load in under 2 seconds and convert 35% better than industry averages. Each project includes mobile-first design, SEO foundation, and 6 months of performance monitoring.",
    features: ["Custom Websites", "Landing Pages", "E-commerce", "Web Applications"],
    projects: [
      { title: "SaaS Platform Rebuild", description: "Redesigned platform that reduced bounce rate by 45%.", image: webDevImg },
      { title: "E-commerce Store", description: "Built a high-converting store with 2.5x improvement in sales.", image: webDevImg },
      { title: "Corporate Website", description: "Modern website with CMS that increased inquiries by 80%.", image: webDevImg },
      { title: "Web Application", description: "Custom dashboard that streamlined client operations.", image: webDevImg }
    ]
  },
  {
    image: digitalMarketingImg,
    title: "Digital Marketing",
    description: "Data-driven campaigns across Google Ads, Meta, and LinkedIn that generate qualified leads at 60% lower cost than traditional agencies. Real-time dashboard tracking and weekly optimization calls included.",
    features: ["Paid Advertising", "Social Media", "Email Marketing", "Analytics & Reporting"],
    projects: [
      { title: "Lead Gen Campaign", description: "Generated 500+ qualified leads per month at $12 CPL.", image: digitalMarketingImg },
      { title: "Brand Awareness", description: "Increased brand recognition by 200% in target market.", image: digitalMarketingImg },
      { title: "Retargeting Strategy", description: "Recovered 35% of abandoned carts through smart retargeting.", image: digitalMarketingImg },
      { title: "Social Media Growth", description: "Grew social following by 10x with engaged audience.", image: digitalMarketingImg }
    ]
  },
  {
    image: aiAutomationImg,
    title: "AI Powered Automations",
    description: "Custom AI workflows that handle repetitive tasks automatically—from lead qualification to customer onboarding to data entry. Save 15-20 hours per employee per week while eliminating human error.",
    features: ["Workflow Automation", "AI Chatbots", "Lead Scoring", "Process Optimization"],
    projects: [
      { title: "Customer Onboarding", description: "Reduced onboarding time from 6 hours to 45 minutes.", image: aiAutomationImg },
      { title: "Lead Qualification Bot", description: "AI that qualifies leads 24/7 with 95% accuracy.", image: aiAutomationImg },
      { title: "Data Entry Automation", description: "Eliminated manual data entry saving 100+ hours monthly.", image: aiAutomationImg },
      { title: "Support Automation", description: "AI chatbot handling 70% of support tickets autonomously.", image: aiAutomationImg }
    ]
  },
  {
    image: integrationImg,
    title: "Integrated Solutions",
    description: "Connect all your tools into one unified system where data flows automatically between your CRM, marketing platform, website, and analytics. Get a single source of truth for your business metrics.",
    features: ["Multi-Channel Strategy", "Unified Analytics", "Cross-Platform Integration", "Holistic Optimization"],
    projects: [
      { title: "CRM Integration", description: "Connected 12 tools into unified system with real-time sync.", image: integrationImg },
      { title: "Analytics Dashboard", description: "Single dashboard showing all business metrics live.", image: integrationImg },
      { title: "Marketing Automation", description: "Unified marketing stack that increased efficiency by 60%.", image: integrationImg },
      { title: "Data Pipeline", description: "Custom data pipeline processing 1M+ records daily.", image: integrationImg }
    ]
  },
  {
    image: customSolutionsImg,
    title: "Custom Solutions",
    description: "Unique challenges need unique solutions. We design and build bespoke automation systems, custom web applications, and specialized integrations that solve problems off-the-shelf software can't touch.",
    features: ["Custom Development", "Bespoke Automations", "Specialized Integrations", "Unique Workflows"],
    projects: [
      { title: "Industry-Specific Tool", description: "Built custom software that became client's competitive edge.", image: customSolutionsImg },
      { title: "Proprietary System", description: "Developed unique automation system saving $500K annually.", image: customSolutionsImg },
      { title: "Custom Integration", description: "Connected legacy systems with modern tools seamlessly.", image: customSolutionsImg },
      { title: "Bespoke Application", description: "Created tailored solution for unique business requirements.", image: customSolutionsImg }
    ]
  }
];

const processSteps = [
  {
    icon: Phone,
    number: "01",
    title: "Data Gathering",
    description: "We analyze your current systems, workflows, and goals to understand where automation can make the biggest impact."
  },
  {
    icon: FileSearch,
    number: "02",
    title: "System Planning",
    description: "Our team designs a comprehensive blueprint tailored to your specific needs and objectives."
  },
  {
    icon: Settings,
    number: "03",
    title: "Development",
    description: "We build and integrate your custom solutions with precision and attention to detail."
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Optimization & Training",
    description: "Fine-tuning for peak performance while ensuring your team is fully equipped to manage the new systems."
  },
  {
    icon: Rocket,
    number: "05",
    title: "Deployment",
    description: "Launch with confidence and ongoing support to ensure long-term success."
  }
];

const testimonials = [
  {
    quote: "Scalgent's automation cut our customer onboarding time from 6 hours to 45 minutes. That's not an exaggeration—we tracked every step. The ROI paid for itself in the first month.",
    name: "Sarah Chen",
    title: "COO, TechFlow Solutions",
    badge: "40% Cost Reduction"
  },
  {
    quote: "We went from page 3 to position 2 for our main keyword in 5 months. More importantly, our organic leads tripled and they're higher quality than our paid traffic ever was.",
    name: "Marcus Rodriguez",
    title: "Founder, GrowthMetrics",
    badge: "3x Organic Leads"
  },
  {
    quote: "The custom dashboard they built shows our entire business at a glance—sales, marketing, operations, all in real-time. We make decisions in minutes that used to take days of manual reporting.",
    name: "Jennifer Watts",
    title: "VP of Operations, Summit Financial",
    badge: "15hrs/week Saved"
  }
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
      { threshold: 0.1 }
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
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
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
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              We build intelligent automation systems that cut operational costs by{" "}
              <span className="gradient-text">40%</span> while scaling your revenue—without hiring more staff
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive solutions combining AI automation, web development, SEO, and digital marketing 
              to transform growing businesses into industry leaders
            </p>
          </div>
        </div>
      </section>

      {/* Flow Steps Bar */}
      <section className="py-8 md:py-12 bg-muted/50 border-y border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {flowSteps.map((step, index) => (
              <div key={step.label} className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-primary/10 to-accent/10">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{step.label}</span>
                </div>
                {index < flowSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-px bg-border" />
                )}
              </div>
            ))}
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
                className="bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col group overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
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
                  
                  <Button 
                    variant="outline" 
                    className="w-full mt-auto group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    onClick={() => setSelectedService(service)}
                  >
                    View more
                  </Button>
                </div>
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
            className={`transition-all duration-700 ${socialProofRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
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
                    transform: socialProofRef.isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'all 0.5s ease-out'
                  }}
                >
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow italic">
                    "{testimonial.quote}"
                  </p>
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
                          index === currentTestimonial ? 'bg-primary' : 'bg-muted-foreground/30'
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
              Join <span className="font-semibold text-foreground">127+</span> companies that have transformed their operations with Scalgent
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
              <div 
                key={step.title}
                className="text-center relative"
              >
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
      <ServiceModal 
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        service={selectedService}
      />
    </div>
  );
};

export default CoreServices;
