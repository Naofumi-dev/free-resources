import { AlertTriangle, CheckCircle, Quote } from "lucide-react";

const challenges = [
  "Manual processes that limit capacity",
  "Disconnected tools and fragmented data",
  "Slow response times and missed opportunities",
];

const advantages = [
  "Automated workflows that scale with demand",
  "Intelligent systems that work around the clock",
  "Data-driven operations that optimize continuously",
];

const ValueFraming = () => {
  return (
    <section className="relative py-20 lg:py-12 bg-muted/30 overflow-hidden w-full">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Title with Gradient Line */}
          <div className="text-center mb-12">
            <div className="inline-block relative">
              <div className="absolute -top-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full" />
              <h2 className="text-3xl md:text-4xl font-bold pt-4">
                The <span className="gradient-text">Scaling</span> Challenge
              </h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Challenge Column - Old/Past Style (Muted) */}
            <div className="relative bg-card p-8 rounded-2xl card-muted overflow-hidden">
              {/* Old/Past visual indicator */}
              <div className="absolute top-0 left-0 w-full h-1 bg-muted-foreground/30" />
              <div className="absolute top-4 right-4">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-muted text-muted-foreground uppercase tracking-wider">
                  Traditional
                </span>
              </div>
              
              <div className="flex items-center gap-3 mb-6 mt-4">
                <div className="p-2 rounded-lg bg-muted border border-dashed border-muted-foreground/30">
                  <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-muted-foreground">
                  Why Businesses Struggle to Scale
                </h3>
              </div>
              <ul className="space-y-4">
                {challenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3 opacity-70">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                    <span className="text-foreground/70 line-through decoration-muted-foreground/30">{challenge}</span>
                  </li>
                ))}
              </ul>
              
              {/* Faded/old effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-muted/20 pointer-events-none rounded-2xl" />
            </div>

            {/* Advantage Column - New/Modern Style (Magnetic Glow) */}
            <div className="relative bg-card p-8 rounded-2xl card-magnetic-glow overflow-hidden">
              {/* New/Modern visual indicator */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
              <div className="absolute top-4 right-4">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wider">
                  AI-Powered
                </span>
              </div>
              
              <div className="flex items-center gap-3 mb-6 mt-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  How High-Performers Operate
                </h3>
              </div>
              <ul className="space-y-4">
                {advantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary mt-2 flex-shrink-0 animate-pulse" />
                    <span className="text-foreground font-medium">{advantage}</span>
                  </li>
                ))}
              </ul>
              
              {/* Glow effect */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>

          {/* Reid Hoffman Quote */}
          <div className="mt-12 max-w-2xl mx-auto">
            <blockquote className="relative text-center">
              <Quote className="w-8 h-8 text-primary/30 mx-auto mb-4" />
              <p className="text-xl md:text-2xl font-heading italic text-foreground/90 leading-relaxed">
                "AI is going to reshape every industry and every job."
              </p>
              <footer className="mt-4 text-muted-foreground">
                <cite className="not-italic">
                  <span className="font-semibold text-foreground">Reid Hoffman</span>
                  <span className="mx-2">—</span>
                  <span>Co-founder, LinkedIn</span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
