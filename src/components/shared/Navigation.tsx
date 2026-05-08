import { useState } from "react";
import { NavLink } from "@/components/shared/NavLink";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-new.png";
import CalendlyModal from "@/components/shared/CalendlyModal";

interface NavigationProps {
  isPastHero?: boolean;
}

const Navigation = ({ isPastHero = false }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/core-services", label: "Services" },
    { to: "/free-resources", label: "Free Resources" },
  ];

  return (
    <>
      {/* Standard top nav - visible on lg when at hero, always on smaller screens */}
      <nav 
        className={`absolute w-full top-0 z-50 bg-background/20 backdrop-blur-md border-b border-border/50 transition-all duration-500 ${
          isPastHero ? "lg:opacity-0 lg:pointer-events-none lg:-translate-y-full" : "lg:opacity-100 lg:translate-y-0"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <NavLink to="/">
              <img src={logo} alt="Scalgent Logo" className="h-[60px] w-auto" />
            </NavLink>

            {/* Centered nav links in pill container */}
            <div className="hidden md:flex items-center gap-1 bg-muted/50 rounded-full px-2 py-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
                  activeClassName="text-foreground font-semibold bg-background/80"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => setIsCalendlyOpen(true)}
            >
              Start Scaling
            </Button>
          </div>
        </div>
      </nav>

      {/* Hamburger button - visible on lg when past hero */}
      <button
        onClick={() => setIsMenuOpen(true)}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full bg-background/90 backdrop-blur-md border border-border/50 shadow-lg transition-all duration-500 ${
          isPastHero ? "lg:opacity-100 lg:scale-100" : "lg:opacity-0 lg:scale-90 lg:pointer-events-none"
        } hidden lg:flex items-center justify-center hover:bg-muted`}
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6 text-foreground" />
      </button>

      {/* Full screen menu modal */}
      <div
        className={`fixed inset-0 z-[100] bg-background transition-all duration-500 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-6 right-6 p-3 rounded-full bg-muted/50 hover:bg-muted transition-colors"
          aria-label="Close menu"
        >
          <X className="h-6 w-6 text-foreground" />
        </button>

        {/* Menu content */}
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
            <img src={logo} alt="Scalgent Logo" className="h-16 w-auto mb-8" />
          </NavLink>

          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-semibold text-foreground/70 hover:text-foreground transition-colors"
                activeClassName="text-foreground gradient-text"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Button 
            variant="hero" 
            size="lg" 
            className="mt-8 text-lg px-8 py-6"
            onClick={() => {
              setIsMenuOpen(false);
              setIsCalendlyOpen(true);
            }}
          >
            Start Scaling
          </Button>
        </div>
      </div>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </>
  );
};

export default Navigation;
