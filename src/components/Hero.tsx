import { Button } from "@/components/ui/button";
import heroSiriOrb from "@/assets/hero-siri-orb.png";
import heroHumanHand from "@/assets/hero-human-hand.png";
import heroAiHand from "@/assets/hero-ai-hand.png";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Siri-like Orb */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img 
          src={heroSiriOrb} 
          alt="" 
          className="w-[600px] h-[600px] object-contain opacity-40 animate-float"
        />
      </div>

      {/* Human Hand - Left */}
      <div className="absolute left-0 bottom-20 pointer-events-none hidden md:block">
        <img 
          src={heroHumanHand} 
          alt="" 
          className="w-[300px] h-[300px] object-contain opacity-80 animate-fade-up"
          style={{ animationDelay: '0.3s' }}
        />
      </div>

      {/* AI Hand - Right */}
      <div className="absolute right-0 bottom-20 pointer-events-none hidden md:block">
        <img 
          src={heroAiHand} 
          alt="" 
          className="w-[300px] h-[300px] object-contain opacity-80 animate-fade-up"
          style={{ animationDelay: '0.3s' }}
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
