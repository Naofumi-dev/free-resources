import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter } from "lucide-react";
import { NavLink } from "@/components/NavLink";

import scalgentLogo from "@/assets/scalgent-logo.png";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        {/* Rhetorical Question Section */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            How much could you grow if <span className="gradient-text">40% of your manual work</span> disappeared?
          </h3>
          <p className="text-muted-foreground text-lg mb-8">
            Let's simplify your operations and unlock your next level of growth.
          </p>
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </div>

        <div className="border-t border-border/50 pt-8 mt-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <img src={scalgentLogo} alt="Scalgent Logo" className="w-8 h-8" />
              <div>
                <div className="font-bold text-lg mb-1">Scalgent</div>
                <p className="text-sm text-muted-foreground">
                  Scaling made simple
                </p>
              </div>
            </div>

            {/* Links & Social */}
            <div className="flex flex-col md:items-end gap-6">
              <div className="flex flex-wrap gap-6">
                <NavLink to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </NavLink>
                <NavLink to="/case-studies" className="text-muted-foreground hover:text-foreground transition-colors">
                  Case Studies
                </NavLink>
                <NavLink to="/client-success" className="text-muted-foreground hover:text-foreground transition-colors">
                  Client Success
                </NavLink>
              </div>

              <div className="flex gap-4">
                <a 
                  href="mailto:hello@scalgent.com" 
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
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
    </footer>
  );
};

export default Footer;
