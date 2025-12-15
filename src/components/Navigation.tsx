import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import logo from "@/assets/logo-new.png";
import logoWhite from "@/assets/logo-white.png";

const Navigation = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/">
            <img
              src={theme === "dark" ? logoWhite : logo}
              alt="Scalgent Logo"
              className="h-[60px] w-auto"
            />
          </NavLink>

          {/* Centered nav links in pill container */}
          <div className="hidden md:flex items-center gap-1 bg-muted/50 rounded-full px-2 py-1.5">
            <NavLink
              to="/"
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              About
            </NavLink>
            <NavLink
              to="/core-services"
              className="px-4 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-background/50 transition-colors"
              activeClassName="text-foreground font-semibold bg-background/80"
            >
              Services
            </NavLink>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button>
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
