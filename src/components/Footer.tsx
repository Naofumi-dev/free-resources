import { useState } from "react";
import { Mail, Linkedin, Check } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import logo from "@/assets/logo-new.png";
import logoWhite from "@/assets/logo-white.png";
import CalendlyModal from "@/components/CalendlyModal";

const trustIndicators = [
  "No obligation, no pressure",
  "30-minute strategy session",
  "Custom roadmap included",
  "Same-day response",
];

const Footer = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <footer className="bg-muted/30 border-t border-border/50">
      {/* CTA Section with Siri-like animated background */}
      <div className="relative overflow-hidden">
        {/* Siri Orb Animation Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[600px] h-[600px]">
            {/* Core glow */}
            <div
              className="absolute inset-0 rounded-full animate-siri-pulse"
              style={{
                background: 'radial-gradient(circle, hsl(225 100% 50% / 0.4) 0%, hsl(280 60% 55% / 0.3) 30%, hsl(354 52% 60% / 0.2) 60%, transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
            {/* Rotating outer ring 1 */}
            <div
              className="absolute inset-[-20%] rounded-full animate-siri-rotate"
              style={{
                background: 'conic-gradient(from 0deg, hsl(225 100% 50% / 0.3), hsl(280 60% 55% / 0.2), hsl(354 52% 60% / 0.3), hsl(225 100% 50% / 0.2), hsl(225 100% 50% / 0.3))',
                filter: 'blur(40px)',
              }}
            />
            {/* Rotating outer ring 2 */}
            <div
              className="absolute inset-[-10%] rounded-full animate-siri-rotate-reverse"
              style={{
                background: 'conic-gradient(from 180deg, hsl(354 52% 60% / 0.2), hsl(225 100% 50% / 0.3), hsl(280 60% 55% / 0.2), hsl(354 52% 60% / 0.3), hsl(354 52% 60% / 0.2))',
                filter: 'blur(50px)',
              }}
            />
            {/* Pulsing inner orb */}
            <div
              className="absolute inset-[25%] rounded-full animate-siri-breathe"
              style={{
                background: 'radial-gradient(circle, hsl(225 100% 60% / 0.5) 0%, hsl(280 60% 55% / 0.3) 50%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />
          </div>
        </div>

        <div className="container mx-auto px-6 py-16 md:py-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how our services can help you scale faster and work smarter
            </p>

            <Button size="lg" className="mb-8" onClick={() => setIsCalendlyOpen(true)}>
              Schedule Your Free Consultation
            </Button>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {indicator}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="flex flex-col gap-4">
              <NavLink to="/">
                <img
                  src={theme === "dark" ? logoWhite : logo}
                  alt="Scalgent Logo"
                  className="h-[3.75rem] w-auto"
                />
              </NavLink>
              <p className="text-muted-foreground text-sm">Scaling made simple with Scalgent</p>
            </div>

            {/* Scalgent Column */}
            <div>
              <h4 className="font-bold mb-4">Scalgent</h4>
              <div className="flex flex-col gap-2">
                <NavLink to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Home
                </NavLink>
                <NavLink to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  About
                </NavLink>
                <NavLink
                  to="/case-studies"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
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
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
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
                  className="p-2 rounded-full bg-muted hover:bg-primary/20 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/scalgent/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-muted hover:bg-primary/20 transition-colors"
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
