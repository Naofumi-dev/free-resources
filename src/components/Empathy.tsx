import { AlertCircle, Clock, Unlink, Users } from "lucide-react";
import TechTexture from "@/components/TechTexture";

const painPoints = [
  {
    icon: Clock,
    text: "Long hours doing work that should be automated"
  },
  {
    icon: AlertCircle,
    text: "Leads slipping through the cracks"
  },
  {
    icon: Unlink,
    text: "Tools that don't talk to each other"
  },
  {
    icon: Users,
    text: "Growing pains without the budget to hire more"
  }
];

const Empathy = () => {
  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      <TechTexture />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Sound <span className="gradient-text">Familiar?</span>
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {painPoints.map((point, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border/50 text-left"
              >
                <div className="flex-shrink-0 p-2 rounded-lg bg-warm-pink/10">
                  <point.icon className="w-5 h-5 text-warm-pink" />
                </div>
                <p className="text-muted-foreground">{point.text}</p>
              </div>
            ))}
          </div>
          
          <p className="text-xl md:text-2xl font-medium text-foreground">
            You don't need more tools or people.{" "}
            <span className="gradient-text">You need better systems.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Empathy;
