import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import WorkflowAnimation from "@/components/WorkflowAnimation";
import CalendlyModal from "@/components/CalendlyModal";
import { BackgroundBeams } from "@/components/BackgroundBeams";
import logoIcon from "@/assets/logo-icon.png";

const Hero = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [scrollYOpacity, setScrollYOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show logo when scroll position is greater than 0
      setScrollYOpacity(window.scrollY < 100 ? Math.round(window.scrollY) : 100);
    };

    // Check on mount (in case page is loaded mid-scroll)
    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-[90vh] w-full flex items-center overflow-hidden bg-background">
      <BackgroundBeams className="z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight animate-fade-up">
              Improve Scalability by{" "}
              <span className="gradient-hero-text">
                30–50% through AI Infrastructure
              </span>
            </h1>

            <p
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join the top 5% of businesses gaining up to 3× more revenue
              through AI-powered systems and automations.
            </p>

            <div
              className="animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                variant="hero"
                size="lg"
                className="text-base sm:text-lg px-6 sm:px-12 py-5 sm:py-6 h-auto w-full sm:w-auto"
                onClick={() => setIsCalendlyOpen(true)}
              >
                <span className="hidden sm:inline">Request Free 30-min Consultation</span>
                <span className="sm:hidden">Free Consultation</span>
              </Button>
            </div>
          </div>

          <div
            className="relative hidden lg:block animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <WorkflowAnimation />
          </div>
        </div>

        {/* Logo that appears only when scrolled */}
        <div
          className={`mx-auto my-8 transition-opacity duration-300 ease-in-out opacity-${scrollYOpacity}`}
        >
          <img src={logoIcon} alt="Scalgent" className="h-12 w-auto mx-auto" />
        </div>
      </div>

      <CalendlyModal
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
      />
    </section>
  );
};

export default Hero;