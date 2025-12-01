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
      
      <main className="relative py-24 overflow-hidden">
        {/* Gradient Stream Background */}
        <div className="gradient-stream" />
        
        <div className="container mx-auto px-6 relative z-10">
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
