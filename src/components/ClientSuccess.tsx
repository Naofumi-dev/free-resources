import { Heart, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import TechTexture from "@/components/TechTexture";

const transformations = [
  {
    icon: Clock,
    label: "Less Manual Work",
    description: "Hours saved every week on tasks that now run themselves"
  },
  {
    icon: Target,
    label: "Faster Response Times",
    description: "Leads get attention instantly, not hours or days later"
  },
  {
    icon: Heart,
    label: "More Time for What Matters",
    description: "Focus on strategy, growth, and actually enjoying your work"
  }
];

const ClientSuccess = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Clients <span className="gradient-text">Experience After</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real transformations, not just metrics
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {transformations.map((item, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-2xl border border-border/50 text-center card-glow"
            >
              <div className="mb-6 inline-flex p-4 rounded-full bg-gradient-to-br from-electric-blue/15 to-warm-pink/15">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.label}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto bg-card rounded-2xl p-8 md:p-10 border border-border/50">
          <blockquote className="text-center">
            <p className="text-xl md:text-2xl text-foreground mb-6 leading-relaxed">
              "I finally have time to think about where my business is going instead of drowning in the day-to-day. 
              The relief is real."
            </p>
            <footer>
              <p className="font-semibold text-foreground">Sarah Chen</p>
              <p className="text-sm text-muted-foreground">CEO, TechFlow Solutions</p>
            </footer>
          </blockquote>
        </div>

        <div className="text-center mt-12">
          <p className="text-xl md:text-2xl font-medium text-foreground mb-8">
            You don't need to work harder to grow.{" "}
            <span className="gradient-text">You need systems that support you.</span>
          </p>
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About What You Need</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccess;
