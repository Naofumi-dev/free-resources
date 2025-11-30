import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Spline 3D Robot */}
      <div className="absolute inset-0 z-0">
        <iframe 
          src='https://my.spline.design/r4xbot-VMWy2dAI7hhHGNVsN4F4KYiM/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="opacity-40"
          title="AI Robot Animation"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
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

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;
