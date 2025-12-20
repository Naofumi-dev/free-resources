import { useState } from "react";
import { Mail, Linkedin, Check } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-new-white.png";
import CalendlyModal from "@/components/CalendlyModal";
import { Ripple } from "@/components/Ripple";
const trustIndicators = ["No obligation", "30-minute strategy session", "Custom roadmap included", "Same-day response"];

const Footer = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <footer className="bg-muted/30 border-t border-border/50 w-full">
      {/* CTA Section */}
      <div className="relative overflow-hidden bg-gradient-animated">
        <Ripple mainCircleSize={300} mainCircleOpacity={0.15} numCircles={10} className="z-0" />
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-10 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-base sm:text-lg text-white/80 mb-3 sm:mb-4">
              AI-powered operations are no longer optional for growing businesses.
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
              They are the foundation of scalable, efficient growth.
            </h2>
            <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8">
              Let's discuss how AI-powered systems can support your business objectives.
            </p>

            <Button
              size="lg"
              className="mb-6 sm:mb-8 bg-white text-primary hover:bg-white/90 text-sm sm:text-lg px-6 sm:px-12 py-4 sm:py-6 h-auto animate-cta-pulse w-full sm:w-auto"
              onClick={() => setIsCalendlyOpen(true)}
            >
              <span className="sm:hidden">Free Consultation</span>
              <span className="hidden sm:inline">Schedule Free 30-min Consultation</span>
            </Button>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-md mx-auto">
              {trustIndicators.map((indicator, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs sm:text-sm text-white/80 justify-center sm:justify-start"
                >
                  <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white flex-shrink-0" />
                  {indicator}
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          .bg-gradient-animated {
            background: linear-gradient(135deg, hsl(225 100% 50%), hsl(354 52% 65%));
            background-size: 200% 200%;
            animation: gradientShift 6s ease-in-out infinite;
          }
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          @keyframes ctaPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
            50% { box-shadow: 0 0 20px 8px rgba(255, 255, 255, 0.2); }
          }
          .animate-cta-pulse {
            animation: ctaPulse 3s ease-in-out infinite;
          }
        `}</style>
      </div>

      {/* Footer Links */}
      <div className="border-t border-border/50 bg-[#10131a] text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="flex flex-col gap-4">
              <NavLink to="/">
                <img src={logo} alt="Scalgent Logo" className="h-[3.75rem] w-auto" />
              </NavLink>
              <p className="text-muted-foreground text-sm">Scaling made simple with Scalgent</p>
            </div>

            {/* Scalgent Column */}
            <div>
              <h4 className="font-bold mb-4">Scalgent</h4>
              <div className="flex flex-col gap-2">
                <NavLink to="/" className="text-muted-foreground hover:text-white transition-colors text-sm">
                  Home
                </NavLink>
                <NavLink to="/about" className="text-muted-foreground hover:text-white transition-colors text-sm">
                  About
                </NavLink>
                <NavLink
                  to="/case-studies"
                  className="text-muted-foreground hover:text-white transition-colors text-sm"
                >
                  Case Studies
                </NavLink>
              </div>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:scalgent1@gmail.com"
                  className="text-muted-foreground hover:text-white transition-colors text-sm"
                >
                  scalgent1@gmail.com
                </a>
              </div>
            </div>

            {/* Social Column */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="mailto:scalgent1@gmail.com"
                  className="p-2 rounded-full bg-muted text-[#10131a] hover:text-white hover:bg-primary/20 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/scalgent/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-muted text-[#10131a] hover:text-white hover:bg-primary/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Scalgent. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </footer>
  );
};

export default Footer;
