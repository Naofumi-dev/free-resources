import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Flowing Wave Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 animate-wave-flow opacity-30"
          style={{
            background: 'linear-gradient(135deg, rgba(186, 167, 255, 0.4) 0%, rgba(255, 182, 193, 0.4) 35%, rgba(135, 206, 235, 0.4) 70%, rgba(186, 167, 255, 0.3) 100%)',
            filter: 'blur(60px)',
            mixBlendMode: 'soft-light',
            width: '120%',
            height: '120%',
            left: '-10%',
            top: '-10%',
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
