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
      
      <main className="relative py-24 overflow-hidden">
        {/* Gradient Stream Background */}
        <div className="gradient-stream" />
        
        <div className="container mx-auto px-6 relative z-10">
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
