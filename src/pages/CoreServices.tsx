import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Search, Code, Megaphone, Bot, Layers, Wrench, Phone, FileSearch, Settings, Rocket, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO",
    description: "Dominate search rankings with data-driven SEO strategies that drive organic traffic and qualified leads to your business.",
    features: ["Technical SEO Audits", "Keyword Research", "Content Optimization", "Link Building"]
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Modern, high-performance websites built to convert visitors into customers with seamless user experiences.",
    features: ["Custom Websites", "Landing Pages", "E-commerce", "Web Applications"]
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Strategic campaigns that reach your ideal audience and drive measurable results across all digital channels.",
    features: ["Paid Advertising", "Social Media", "Email Marketing", "Analytics & Reporting"]
  },
  {
    icon: Bot,
    title: "AI Powered Automations",
    description: "Transform manual workflows into intelligent, self-running systems that save time and scale your operations.",
    features: ["Workflow Automation", "AI Chatbots", "Lead Scoring", "Process Optimization"]
  },
  {
    icon: Layers,
    title: "Integrated Solutions",
    description: "Combine our core services into a powerful, unified system that maximizes efficiency and ROI.",
    features: ["Multi-Channel Strategy", "Unified Analytics", "Cross-Platform Integration", "Holistic Optimization"]
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    description: "Tailored solutions designed specifically for your unique business challenges and goals.",
    features: ["Custom Development", "Bespoke Automations", "Specialized Integrations", "Unique Workflows"]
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

const CoreServices = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Core Services</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Comprehensive solutions designed to transform your business operations, 
              drive growth, and keep you ahead of the competition.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className="bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-5 inline-flex p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                
                <ul className="space-y-2 mb-6 flex-grow">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="w-full mt-auto" asChild>
                  <a href="#contact">Get Free Consultation</a>
                </Button>
              </div>
            ))}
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

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30" id="contact">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how our services can help you scale faster and work smarter.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:scalgent1@gmail.com">Let's Talk About Your Business</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CoreServices;
