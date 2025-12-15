import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Horizontal Color Wave */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute w-[200%] h-32 top-1/2 -translate-y-1/2 left-0 animate-wave-horizontal" 
          style={{
            background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.15) 15%, hsl(var(--warm-pink) / 0.2) 30%, hsl(var(--primary) / 0.15) 45%, transparent 50%, hsl(var(--primary) / 0.15) 55%, hsl(var(--warm-pink) / 0.2) 70%, hsl(var(--primary) / 0.15) 85%, transparent 100%)',
            filter: 'blur(60px)'
          }} 
        />
        <div 
          className="absolute w-[200%] h-24 top-[45%] -translate-y-1/2 left-0 animate-wave-horizontal-reverse" 
          style={{
            background: 'linear-gradient(90deg, transparent 0%, hsl(var(--warm-pink) / 0.1) 20%, hsl(var(--primary) / 0.15) 40%, transparent 50%, hsl(var(--warm-pink) / 0.1) 60%, hsl(var(--primary) / 0.15) 80%, transparent 100%)',
            filter: 'blur(50px)',
            animationDelay: '-3s'
          }} 
        />
        <div 
          className="absolute w-[200%] h-20 top-[55%] -translate-y-1/2 left-0 animate-wave-horizontal" 
          style={{
            background: 'linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.1) 25%, hsl(var(--warm-pink) / 0.15) 50%, hsl(var(--primary) / 0.1) 75%, transparent 100%)',
            filter: 'blur(40px)',
            animationDelay: '-5s'
          }} 
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
          <span className="text-foreground block mb-2">Tired of Running Everything Manually?</span>
          <span className="gradient-hero-text block">There's a Simpler Way to Grow</span>
        </h1>
        
        <p 
          className="text-xl md:text-2xl font-subheading text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-up" 
          style={{ animationDelay: '0.2s' }}
        >
          You're juggling too many tasks, losing leads, and spending hours on work that should run itself. 
          You don't need more tools or staff—you need systems that actually work together.
        </p>
        
        <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
            <a href="#contact">See How Your Business Can Run More Smoothly</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;