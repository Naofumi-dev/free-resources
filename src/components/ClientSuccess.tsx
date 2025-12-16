import { TrendingUp, Clock, BarChart3, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechTexture from "@/components/TechTexture";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Solutions",
    quote:
      "Scalgent transformed our sales process completely. What used to take 20 hours per week now runs automatically. Our team focuses on closing deals, not chasing leads.",
    metrics: [
      { label: "Lead Response Time", value: "-85%", color: "from-electric-blue to-warm-pink" },
      { label: "Conversion Rate", value: "+156%", color: "from-warm-pink to-electric-blue" },
      { label: "Team Productivity", value: "+210%", color: "from-electric-blue to-warm-pink" },
    ],
  },
  {
    name: "Marcus Thompson",
    role: "Owner, StyleCraft Salon",
    quote:
      "The automated booking system paid for itself in the first month. No more missed appointments, and my clients love how easy it is to book and get reminders.",
    metrics: [
      { label: "No-Show Rate", value: "-72%", color: "from-electric-blue to-warm-pink" },
      { label: "Online Bookings", value: "+145%", color: "from-warm-pink to-electric-blue" },
      { label: "Monthly Revenue", value: "+$8.5K", color: "from-electric-blue to-warm-pink" },
    ],
  },
  {
    name: "Dr. Amanda Rivera",
    role: "Director, Urban Dental Care",
    quote:
      "Insurance verification used to be a nightmare. Now it's automatic. Our front desk staff can focus on patient care instead of paperwork.",
    metrics: [
      { label: "Admin Time", value: "-65%", color: "from-electric-blue to-warm-pink" },
      { label: "Patient Satisfaction", value: "+51%", color: "from-warm-pink to-electric-blue" },
      { label: "Annual Savings", value: "$95K", color: "from-electric-blue to-warm-pink" },
    ],
  },
];

const outcomes = [
  {
    icon: Clock,
    metric: "85%",
    label: "Faster Response Times",
    description: "Automated systems respond instantly to leads and inquiries.",
  },
  {
    icon: TrendingUp,
    metric: "156%",
    label: "Higher Conversion Rates",
    description: "Intelligent routing ensures leads reach the right destination.",
  },
  {
    icon: BarChart3,
    metric: "60%",
    label: "Reduced Manual Workload",
    description: "Teams focus on high-value activities instead of repetitive tasks.",
  },
  {
    icon: CheckCircle,
    metric: "99.9%",
    label: "System Reliability",
    description: "Automated processes run consistently without interruption.",
  },
];

const ClientSuccess = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Measured</span> Outcomes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Operational improvements achieved through AI-powered systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {outcomes.map((outcome, index) => (
            <div
              key={outcome.label}
              className="bg-card p-6 rounded-2xl border border-border/50 text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-electric-blue/10 to-warm-pink/10 mb-4">
                <outcome.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">{outcome.metric}</div>
              <div className="font-semibold mb-2">{outcome.label}</div>
              <p className="text-sm text-muted-foreground">{outcome.description}</p>
            </div>
          ))}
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
      </div>
    </section>
  );
};

export default ClientSuccess;
