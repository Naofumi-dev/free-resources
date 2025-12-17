import { AlertTriangle, CheckCircle, Quote, TrendingDown, TrendingUp } from "lucide-react";
import AnimatedCurves from "./AnimatedCurves";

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
      <AnimatedCurves />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">The Evolution</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              The <span className="gradient-text">Scaling</span> Challenge
            </h2>
          </div>

          {/* 3D Tilted Cards Container */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 perspective-1000">
            {/* Challenge Column - Tilted Left */}
            <div 
              className="relative group"
              style={{ perspective: '1000px' }}
            >
              <div 
                className="relative bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-border/50 overflow-hidden transition-all duration-500 hover:border-muted-foreground/30"
                style={{ 
                  transform: 'rotateY(8deg) rotateX(2deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Muted corner accent */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-muted-foreground/10 to-transparent rounded-br-full" />
                
                {/* Header */}
                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-muted/80 border border-dashed border-muted-foreground/20">
                      <TrendingDown className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider">Legacy</span>
                      <h3 className="text-lg font-bold text-muted-foreground">Traditional Approach</h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <ul className="space-y-5 relative">
                  {challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-4 group/item">
                      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-muted/60 flex items-center justify-center border border-dashed border-muted-foreground/20">
                        <span className="text-xs font-mono text-muted-foreground/60">0{index + 1}</span>
                      </div>
                      <span className="text-foreground/50 text-sm leading-relaxed pt-1 line-through decoration-muted-foreground/30">{challenge}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom fade effect */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-muted/30 to-transparent pointer-events-none rounded-b-3xl" />
              </div>
              
              {/* Shadow for 3D effect */}
              <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/5 blur-xl rounded-full" />
            </div>

            {/* Advantage Column - Tilted Right */}
            <div 
              className="relative group"
              style={{ perspective: '1000px' }}
            >
              <div 
                className="relative bg-card p-8 rounded-3xl border border-primary/20 overflow-hidden transition-all duration-500 hover:border-primary/40 card-magnetic-glow"
                style={{ 
                  transform: 'rotateY(-8deg) rotateX(2deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Gradient corner accent */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/20 via-secondary/10 to-transparent rounded-bl-full" />
                
                {/* Header */}
                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">AI-Powered</span>
                      <h3 className="text-lg font-bold text-foreground">Modern Operations</h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <ul className="space-y-5 relative">
                  {advantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-4 group/item">
                      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground font-medium text-sm leading-relaxed pt-1">{advantage}</span>
                    </li>
                  ))}
                </ul>

                {/* Glow effects */}
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
              </div>
              
              {/* Shadow for 3D effect */}
              <div className="absolute -bottom-4 left-4 right-4 h-8 bg-primary/10 blur-xl rounded-full" />
            </div>
          </div>

          {/* Reid Hoffman Quote - Floating Card Style */}
          <div className="mt-20 max-w-3xl mx-auto">
            <div 
              className="relative bg-card/60 backdrop-blur-sm p-10 rounded-3xl border border-border/30"
              style={{ 
                transform: 'rotateX(2deg)',
                transformStyle: 'preserve-3d'
              }}
            >
              <blockquote className="relative text-center">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20">
                  <Quote className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xl md:text-2xl font-heading italic text-foreground/90 leading-relaxed mt-4">
                  "AI is going to reshape every industry and every job."
                </p>
                <footer className="mt-6 flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                    <span className="text-sm font-bold text-foreground">RH</span>
                  </div>
                  <div className="text-left">
                    <span className="font-semibold text-foreground block">Reid Hoffman</span>
                    <span className="text-sm text-muted-foreground">Co-founder, LinkedIn</span>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
