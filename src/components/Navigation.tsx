import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navigation = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <img src={logo} alt="Scalgent Logo" className="h-[1.75rem] w-auto" />
            <span className="text-2xl font-bold gradient-text">Scalgent</span>
          </NavLink>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLink 
              to="/" 
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Home
            </NavLink>
            <NavLink 
              to="/case-studies" 
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Case Studies
            </NavLink>
            <NavLink 
              to="/client-success" 
              className="text-foreground/70 hover:text-foreground transition-colors"
              activeClassName="text-foreground font-semibold"
            >
              Client Success
            </NavLink>
            
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">Let's Talk</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
