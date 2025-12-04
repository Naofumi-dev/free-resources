# Scalgent Website - Complete Code Reference

This file contains all the code used in the Scalgent website.

---

## index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Scalgent - Grow Faster and Work Less with AI-Powered Operations</title>
    <meta name="description" content="Transform your business operations with modern AI automation. Scalgent helps startups and growing businesses scale without burnout through intelligent workflow automation." />
    <meta name="author" content="Scalgent" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <!-- Note: Visby and Neue Montreal are commercial fonts. Add your font files or CDN links here -->
    <style>
      @import url('https://fonts.cdnfonts.com/css/visby-cf');
      @import url('https://fonts.cdnfonts.com/css/neue-montreal');
    </style>

    <meta property="og:title" content="Scalgent - AI-Powered Business Operations" />
    <meta property="og:description" content="Turn repetitive tasks into automated systems that help your business scale faster and work less" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Scalgent" />
    <meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## src/main.tsx

```tsx
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

---

## src/App.tsx

```tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import CaseStudies from "./pages/CaseStudies";
import ClientSuccessPage from "./pages/ClientSuccessPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/client-success" element={<ClientSuccessPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
```

---

## src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 0%;

    --card: 0 0% 100%;
    --card-foreground: 0 0% 0%;

    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 0%;

    --primary: 225 100% 50%;
    --primary-foreground: 0 0% 100%;

    --secondary: 354 52% 65%;
    --secondary-foreground: 0 0% 100%;

    --muted: 0 0% 96%;
    --muted-foreground: 0 0% 45%;

    --accent: 225 100% 50%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;

    --border: 0 0% 90%;
    --input: 0 0% 90%;
    --ring: 225 100% 50%;

    --radius: 1rem;

    /* Scalgent Brand Colors */
    --electric-blue: 225 100% 50%;
    --warm-pink: 354 52% 65%;
    --pure-white: 0 0% 100%;
    --pure-black: 0 0% 0%;
    --soft-gray: 0 0% 60%;

    /* Gradients */
    --gradient-primary: linear-gradient(135deg, hsl(225 100% 50%), hsl(354 52% 65%));
    --gradient-hero: linear-gradient(90deg, hsl(225 100% 45%) 0%, hsl(225 100% 55%) 30%, hsl(280 60% 55%) 70%, hsl(354 52% 60%) 100%);
    --gradient-glow: radial-gradient(circle at center, hsl(225 100% 50% / 0.15), transparent);

    /* Shadows & Glows */
    --shadow-card: 0 4px 24px hsl(225 100% 50% / 0.08);
    --shadow-glow: 0 0 32px hsl(225 100% 50% / 0.2);
    --shadow-soft: 0 2px 12px hsl(0 0% 0% / 0.06);

    /* Animations */
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-bounce: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }

  .dark {
    --background: 0 0% 10%;
    --foreground: 0 0% 100%;
    --card: 0 0% 12%;
    --card-foreground: 0 0% 100%;
    --primary: 225 100% 60%;
    --primary-foreground: 0 0% 100%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-family: 'Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Visby CF', sans-serif;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
}

@layer utilities {
  .gradient-text {
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .gradient-hero-text {
    background: var(--gradient-hero);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glow-border {
    border: 1px solid transparent;
    background: linear-gradient(white, white) padding-box,
                var(--gradient-primary) border-box;
    transition: var(--transition-smooth);
  }

  .glow-border:hover {
    box-shadow: var(--shadow-glow);
  }

  .card-glow {
    box-shadow: var(--shadow-card);
    transition: var(--transition-smooth);
  }

  .card-glow:hover {
    box-shadow: var(--shadow-glow);
    transform: translateY(-4px);
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }

  .animate-glow {
    animation: glow 2s ease-in-out infinite alternate;
  }

  @keyframes glow {
    from {
      box-shadow: 0 0 20px hsl(225 100% 50% / 0.2);
    }
    to {
      box-shadow: 0 0 40px hsl(225 100% 50% / 0.4);
    }
  }

  .animate-fade-up {
    animation: fadeUp 0.6s ease-out forwards;
    opacity: 0;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-wave-flow {
    animation: wave-flow 12s ease-in-out infinite;
  }

  @keyframes wave-flow {
    0%, 100% {
      transform: translateX(-2%) translateY(0px);
    }
    50% {
      transform: translateX(2%) translateY(-10px);
    }
  }
}
```

---

## tailwind.config.ts

```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        "electric-blue": "hsl(var(--electric-blue))",
        "warm-pink": "hsl(var(--warm-pink))",
        "soft-gray": "hsl(var(--soft-gray))",
      },
      fontFamily: {
        sans: ['Neue Montreal', 'system-ui', 'sans-serif'],
        heading: ['Visby CF', 'sans-serif'],
        subheading: ['Neue Montreal', 'sans-serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

---

## src/pages/Index.tsx

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Services />
      <Process />
      <Audience />
      <ClientSuccess />
      <Footer />
    </div>
  );
};

export default Index;
```

---

## src/pages/About.tsx

```tsx
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Lightbulb, Target, Zap, Award } from "lucide-react";
import { useState } from "react";

const founders = [
  {
    name: "Team Member 1",
    role: "Co-Founder",
    description: "Passionate about building systems that help businesses scale efficiently.",
  },
  {
    name: "Team Member 2",
    role: "Co-Founder",
    description: "Focused on creating seamless automation solutions for growing companies.",
  },
];

const team = [
  { name: "Operations Lead", role: "Operations", description: "" },
  { name: "Systems Architect", role: "Development", description: "" },
  { name: "Client Success Manager", role: "Client Success", description: "" },
  { name: "Automation Specialist", role: "Automation", description: "" },
];

const visionCards = [
  {
    title: "Systemize Every Business",
    description: "From startups to established enterprises, we build the operational backbone you need.",
    icon: Target,
  },
  {
    title: "Be the Tech Backbone",
    description: "Supporting the boldest brands with infrastructure that scales with their ambition.",
    icon: Zap,
  },
  {
    title: "Turn Founders Into Operators",
    description: "Empowering business owners to focus on growth while systems handle the rest.",
    icon: Users,
  },
];

const differentiators = [
  { title: "Strategy + Execution", description: "We don't just plan—we build and implement." },
  { title: "Scale-Ready Architecture", description: "Systems designed to grow with your business." },
  { title: "Optimization Never Ends", description: "Continuous improvement is built into our process." },
  { title: "Local Insight, Global Standards", description: "Understanding local needs with world-class execution." },
  { title: "You Own Everything", description: "Full ownership of all systems and processes we create." },
];

const About = () => {
  const [activeTab, setActiveTab] = useState<"founders" | "team">("founders");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            How <span className="gradient-text">Scalgent</span> was born
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Most traditional businesses still run their digital marketing and SOPs the slow, manual way. It wastes time, adds operational stress, and limits revenue — while AI-ready competitors move faster every day.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            Scalgent was built to close that gap.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            We design AI-powered marketing systems and automated SOPs that streamline work, remove repetitive tasks, and make scaling easier. With real operator experience, we focus on solutions that actually help teams grow in the real world.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            We partner with brands ready to modernize their processes, save hours every week, and scale confidently with AI. If growth is the goal, Scalgent makes it achievable.
          </p>
        </section>

        {/* Meet Our Team Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">Meet Our Team</h2>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Engineers, growth hackers, designers, strategists — built by operators, not just coders.
              Get to know the people behind the build.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center mb-12">
            <div className="flex bg-muted/50 rounded-full p-1">
              <button
                onClick={() => setActiveTab("founders")}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeTab === "founders"
                    ? "bg-background text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                The Founders
              </button>
              <button
                onClick={() => setActiveTab("team")}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeTab === "team"
                    ? "bg-background text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Our Team
              </button>
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {(activeTab === "founders" ? founders : team).map((member, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-primary/10 to-primary/5 border border-border/50 aspect-[3/4] flex flex-col justify-end p-6 hover:border-primary/30 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                <div className="relative z-10">
                  <h3 className="font-bold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                  {member.description && (
                    <p className="text-sm mt-2 text-muted-foreground">{member.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* Vision Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Target className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">The Vision</h2>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From startups needing streamlined operations... to established businesses ready to scale bigger and faster.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {visionCards.map((card, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-all group"
              >
                <card.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-xl mb-3">{card.title}</h3>
                <p className="text-muted-foreground">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What Makes Us Different Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">What Makes Us Different</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-xl p-6 border border-border/50 hover:border-primary/30 transition-all text-center"
              >
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Scale Smarter</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Let's talk about how we can help streamline your operations and unlock growth.
          </p>
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
```

---

## src/pages/CaseStudies.tsx

```tsx
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

const caseStudies = [
  {
    company: "TechFlow Solutions",
    industry: "SaaS Startup",
    problem: "Manual lead qualification eating 20 hours/week of sales team time",
    solution: "AI-powered lead scoring system with automated routing and nurturing sequences",
    build: "Custom CRM integration, automated email workflows, lead scoring algorithm",
    results: [
      { metric: "Time Saved", value: "85%", icon: Clock },
      { metric: "Lead Conversion", value: "+156%", icon: TrendingUp },
      { metric: "Revenue Growth", value: "+240K/yr", icon: DollarSign }
    ]
  },
  {
    company: "StyleCraft Salon",
    industry: "Local Service Business",
    problem: "Missed appointments and manual booking causing revenue loss",
    solution: "Automated booking system with SMS reminders and follow-up campaigns",
    build: "Online booking portal, automated reminder system, review request automation",
    results: [
      { metric: "No-Shows", value: "-72%", icon: Clock },
      { metric: "Bookings", value: "+45%", icon: TrendingUp },
      { metric: "Monthly Revenue", value: "+$8,500", icon: DollarSign }
    ]
  },
  {
    company: "GrowthMark Agency",
    industry: "Marketing Agency",
    problem: "Client reporting consuming 15+ hours per week across team",
    solution: "Automated dashboard and reporting system with real-time data",
    build: "Custom analytics dashboard, automated report generation, client portal",
    results: [
      { metric: "Reporting Time", value: "-90%", icon: Clock },
      { metric: "Client Satisfaction", value: "+38%", icon: TrendingUp },
      { metric: "Capacity Increase", value: "+6 clients", icon: DollarSign }
    ]
  },
  {
    company: "Urban Dental Care",
    industry: "Healthcare",
    problem: "Patient follow-ups and insurance verification entirely manual",
    solution: "Intelligent patient communication system with automated verification",
    build: "Patient portal, automated insurance checking, follow-up sequences",
    results: [
      { metric: "Admin Time", value: "-65%", icon: Clock },
      { metric: "Patient Retention", value: "+51%", icon: TrendingUp },
      { metric: "Annual Savings", value: "$95K", icon: DollarSign }
    ]
  }
];

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Case Studies</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real businesses. Real challenges. Real transformations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {caseStudies.map((study, index) => (
              <div 
                key={study.company}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 card-glow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-2">{study.company}</h2>
                    <p className="text-sm text-primary font-semibold">{study.industry}</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-muted-foreground mb-2">THE PROBLEM</h3>
                      <p className="text-foreground">{study.problem}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-muted-foreground mb-2">THE SOLUTION</h3>
                      <p className="text-foreground">{study.solution}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-muted-foreground mb-2">THE BUILD</h3>
                      <p className="text-foreground">{study.build}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-muted-foreground mb-3">THE RESULTS</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {study.results.map((result) => (
                          <div 
                            key={result.metric}
                            className="text-center p-4 rounded-xl bg-gradient-to-br from-electric-blue/5 to-warm-pink/5 border border-border/50"
                          >
                            <result.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                            <div className="text-2xl font-bold gradient-text mb-1">{result.value}</div>
                            <div className="text-xs text-muted-foreground">{result.metric}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
```

---

## src/pages/ClientSuccessPage.tsx

```tsx
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Play, TrendingUp, Users, Award } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote: "Scalgent transformed our sales process completely. What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metrics: [
      { label: "Lead Response Time", value: "-85%", color: "from-electric-blue to-warm-pink" },
      { label: "Conversion Rate", value: "+156%", color: "from-warm-pink to-electric-blue" },
      { label: "Team Productivity", value: "+210%", color: "from-electric-blue to-warm-pink" }
    ]
  },
  {
    name: "Marcus Thompson",
    role: "Owner, StyleCraft Salon",
    quote: "The automated booking system paid for itself in the first month. No more missed appointments, and my clients love how easy it is to book and get reminders.",
    metrics: [
      { label: "No-Show Rate", value: "-72%", color: "from-electric-blue to-warm-pink" },
      { label: "Online Bookings", value: "+145%", color: "from-warm-pink to-electric-blue" },
      { label: "Monthly Revenue", value: "+$8.5K", color: "from-electric-blue to-warm-pink" }
    ]
  },
  {
    name: "Dr. Amanda Rivera",
    role: "Director, Urban Dental Care",
    quote: "Insurance verification used to be a nightmare. Now it's automatic. Our front desk staff can focus on patient care instead of paperwork.",
    metrics: [
      { label: "Admin Time", value: "-65%", color: "from-electric-blue to-warm-pink" },
      { label: "Patient Satisfaction", value: "+51%", color: "from-warm-pink to-electric-blue" },
      { label: "Annual Savings", value: "$95K", color: "from-electric-blue to-warm-pink" }
    ]
  }
];

const ClientSuccessPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Client Success</span> Stories
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear directly from business owners who transformed their operations with Scalgent
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-20 max-w-4xl mx-auto">
            <div className="text-center p-8 bg-card rounded-2xl border border-border/50">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl border border-border/50">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-bold gradient-text mb-2">$2.4M+</div>
              <div className="text-muted-foreground">Revenue Generated</div>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl border border-border/50">
              <Award className="w-12 h-12 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-bold gradient-text mb-2">12,000+</div>
              <div className="text-muted-foreground">Hours Saved</div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="space-y-12 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.name}
                className="bg-card rounded-2xl overflow-hidden border border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Video Section */}
                  <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 flex items-center justify-center relative group cursor-pointer">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all"></div>
                    <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-primary ml-1" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="mb-6">
                        <div className="font-bold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {testimonial.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-muted-foreground">{metric.label}</span>
                            <span className="font-bold gradient-text">{metric.value}</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className={`h-full w-3/4 bg-gradient-to-r ${metric.color} rounded-full`}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-20 p-12 bg-gradient-to-br from-electric-blue/5 to-warm-pink/5 rounded-2xl border border-border/50">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Write Your <span className="gradient-text">Success Story?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join 50+ businesses that are scaling faster and working less
            </p>
            <Button variant="hero" size="lg" className="text-lg px-12" asChild>
              <a href="#contact">Let's Talk About Your Business</a>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ClientSuccessPage;
```

---

## src/pages/NotFound.tsx

```tsx
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
```

---

## src/components/Navigation.tsx

```tsx
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navigation = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/">
            <img src={logo} alt="Scalgent Logo" className="h-10 w-auto" />
          </NavLink>
          
          {/* Centered nav links in pill container */}
          <div className="hidden md:flex items-center gap-1 bg-muted/50 rounded-full px-2 py-1.5">
            <NavLink 
              to="/" 
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              About
            </NavLink>
            <NavLink 
              to="/case-studies" 
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              Case Studies
            </NavLink>
          </div>
          
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">Let's Talk</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
```

---

## src/components/NavLink.tsx

```tsx
import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(className, isActive && activeClassName, isPending && pendingClassName)
        }
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
```

---

## src/components/Hero.tsx

```tsx
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Flowing Wave Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 animate-wave-flow"
          style={{
            background: 'linear-gradient(135deg, rgba(186, 167, 255, 0.6) 0%, rgba(255, 182, 193, 0.6) 35%, rgba(135, 206, 235, 0.6) 70%, rgba(186, 167, 255, 0.5) 100%)',
            filter: 'blur(80px)',
            mixBlendMode: 'normal',
            width: '120%',
            height: '120%',
            left: '-10%',
            top: '-10%',
            opacity: 0.5,
          }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
          <span className="text-foreground block mb-2">Grow Faster and Work Less</span>
          <span className="gradient-hero-text block">With Modern AI-Powered Operations</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-subheading text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Turn repetitive tasks into simple, automated systems that help your business run smoother and scale faster.
        </p>
        
        <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
```

---

## src/components/Services.tsx

```tsx
import { Zap, TrendingUp, Filter, Globe, Database, FileText } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "AI Automations",
    description: "Transform manual workflows into intelligent, self-running systems that work 24/7."
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Build scalable marketing engines with automated campaigns and intelligent targeting."
  },
  {
    icon: Filter,
    title: "Funnel Building",
    description: "Create high-converting customer journeys that nurture leads into loyal customers."
  },
  {
    icon: Globe,
    title: "Website Creation",
    description: "Launch modern, automation-ready websites that convert visitors into customers."
  },
  {
    icon: Database,
    title: "CRM Setup",
    description: "Implement smart customer relationship systems with automated pipelines and routing."
  },
  {
    icon: FileText,
    title: "SOP Refinement",
    description: "Document and optimize your processes for consistent, scalable operations."
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-background" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="gradient-text">Scalgent</span> Does
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Six core services that transform how your business operates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-glow bg-card p-8 rounded-2xl border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
```

---

## src/components/Process.tsx

```tsx
import { Phone, FileSearch, Wrench, TrendingUp, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: Phone,
    title: "Data Gathering",
    description: "We collect and analyze your current processes to understand your unique needs."
  },
  {
    icon: FileSearch,
    title: "System Planning",
    description: "We design a strategic roadmap tailored to optimize your workflow."
  },
  {
    icon: Wrench,
    title: "Development",
    description: "We build your custom automation systems with precision and care."
  },
  {
    icon: TrendingUp,
    title: "Optimization & Training",
    description: "Fine-tune performance and train your team to leverage the new systems."
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "We launch your systems and ensure everything runs smoothly from day one."
  }
];

const Process = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">Scalgent Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A proven 5-step process to transform your operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {steps.map((step, index) => (
            <div 
              key={step.title}
              className="bg-card p-6 rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-electric-blue/20 to-warm-pink/20 animate-glow">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-bold text-primary mb-2">Step {index + 1}</div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
```

---

## src/components/Audience.tsx

```tsx
import { Sparkles, TrendingUp, BarChart3, RefreshCw, Store, Clock } from "lucide-react";

const audiences = [
  {
    icon: Sparkles,
    title: "Startups",
    description: "Businesses building from the ground up and needing smart systems from day one."
  },
  {
    icon: TrendingUp,
    title: "Growing Businesses",
    description: "Teams expanding fast and looking to automate everyday work."
  },
  {
    icon: BarChart3,
    title: "Revenue Plateau Companies",
    description: "Brands stuck at a ceiling and ready to unlock new growth."
  },
  {
    icon: RefreshCw,
    title: "Old-System Companies",
    description: "Businesses running on outdated processes that need modernizing."
  },
  {
    icon: Store,
    title: "Local Service Businesses",
    description: "Shops and service providers who want smoother, faster daily operations."
  },
  {
    icon: Clock,
    title: "Time-Drained Small Businesses",
    description: "Owners who want to save hours and get their time back without hiring more people."
  }
];

const Audience = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who We <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From startups to established businesses, we help teams scale smarter
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div 
              key={audience.title}
              className="group bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 card-glow"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 group-hover:from-electric-blue/20 group-hover:to-warm-pink/20 transition-all">
                  <audience.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{audience.title}</h3>
                  <p className="text-muted-foreground">{audience.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
```

---

## src/components/ClientSuccess.tsx

```tsx
import { Play, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ClientSuccess = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Client Success</span> Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from businesses just like yours
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Video Testimonial */}
          <div className="bg-card rounded-2xl overflow-hidden card-glow border border-border/50">
            <div className="aspect-video bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all"></div>
              <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-primary ml-1" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Sarah Chen, CEO of TechFlow</h3>
              <p className="text-muted-foreground">
                "Scalgent helped us automate 60% of our repetitive tasks. Our team now focuses on growth, not busywork."
              </p>
            </div>
          </div>

          {/* Metrics Card */}
          <div className="bg-card rounded-2xl p-8 border border-border/50 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-electric-blue/10 to-warm-pink/10 mb-6">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="font-semibold">Success Metrics</span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">The Problem</h4>
                  <p className="text-foreground">Manual lead follow-ups causing 40% prospect loss</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">The Solution</h4>
                  <p className="text-foreground">AI-powered lead nurturing system with intelligent routing</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">The Result</h4>
                  <div className="space-y-3 mt-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Response Time</span>
                        <span className="font-bold text-primary">-85%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-[85%] bg-gradient-to-r from-electric-blue to-warm-pink rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Conversion Rate</span>
                        <span className="font-bold text-primary">+156%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-r from-electric-blue to-warm-pink rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button variant="hero" className="w-full" size="lg">
                Want These Results?
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
```

---

## src/components/Footer.tsx

```tsx
import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        {/* Rhetorical Question Section */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            How much could you grow if <span className="gradient-text">40% of your manual work</span> disappeared?
          </h3>
          <p className="text-muted-foreground text-lg mb-8">
            Let's simplify your operations and unlock your next level of growth.
          </p>
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>

        <div className="border-t border-border/50 pt-8 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="flex flex-col gap-4">
              <NavLink to="/">
                <img src={logo} alt="Scalgent Logo" className="h-[3.75rem] w-auto" />
              </NavLink>
              <p className="text-muted-foreground text-sm">
                Scaling made simple with Scalgent
              </p>
            </div>

            {/* Scalgent Column */}
            <div>
              <h4 className="font-bold mb-4">Scalgent</h4>
              <div className="flex flex-col gap-2">
                <NavLink to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Home
                </NavLink>
                <NavLink to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  About
                </NavLink>
                <NavLink to="/case-studies" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Case Studies
                </NavLink>
              </div>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="flex flex-col gap-2">
                <a 
                  href="mailto:scalgent1@gmail.com" 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  scalgent1@gmail.com
                </a>
              </div>
            </div>

            {/* Social Column */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a 
                  href="mailto:scalgent1@gmail.com" 
                  className="p-2 rounded-full bg-muted hover:bg-primary/20 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/scalgent/about/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-muted hover:bg-primary/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Scalgent. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

---

## src/components/ui/button.tsx

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "glow-border bg-background text-foreground font-semibold uppercase tracking-wide hover:shadow-[0_0_32px_hsl(225_100%_50%_/_0.3)] transition-all duration-300",
        gradient: "bg-gradient-to-r from-electric-blue to-warm-pink text-white font-semibold hover:opacity-90 transition-opacity",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

---

## src/lib/utils.ts

```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

This document contains all the primary code files for the Scalgent website.
