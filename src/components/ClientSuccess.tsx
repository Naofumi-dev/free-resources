import { Play, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ClientSuccess = () => {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      {/* Gradient Stream Background */}
      <div className="gradient-stream" />
      
      <div className="container mx-auto px-6 relative z-10">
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
