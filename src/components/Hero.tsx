import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Abstract Curve Line Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="curveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(225 100% 50% / 0.1)" />
              <stop offset="50%" stopColor="hsl(280 60% 55% / 0.2)" />
              <stop offset="100%" stopColor="hsl(354 52% 60% / 0.1)" />
            </linearGradient>
            <linearGradient id="curveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(354 52% 60% / 0.08)" />
              <stop offset="50%" stopColor="hsl(225 100% 50% / 0.15)" />
              <stop offset="100%" stopColor="hsl(280 60% 55% / 0.08)" />
            </linearGradient>
          </defs>
          <path
            d="M-100,400 Q200,200 500,400 T1100,400 T1700,400"
            fill="none"
            stroke="url(#curveGradient1)"
            strokeWidth="120"
            className="animate-curve-flow"
            style={{ filter: 'blur(40px)' }}
          />
          <path
            d="M-100,450 Q300,600 600,400 T1200,500 T1800,350"
            fill="none"
            stroke="url(#curveGradient2)"
            strokeWidth="80"
            className="animate-curve-flow-reverse"
            style={{ filter: 'blur(30px)' }}
          />
          <path
            d="M-100,350 Q400,150 700,350 T1300,300 T1900,400"
            fill="none"
            stroke="url(#curveGradient1)"
            strokeWidth="60"
            className="animate-curve-flow-slow"
            style={{ filter: 'blur(25px)' }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
          <span className="text-foreground block mb-2">Grow Faster and Work Less</span>
          <span className="gradient-hero-text block">With Modern AI-Powered Operations</span>
        </h1>

        <p
          className="text-xl md:text-2xl font-subheading text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          We help businesses operate like the top 5% by running on AI-powered systems used by
          companies seeing up to 3× more revenue.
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