import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Phone } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logo-new.png";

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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="flex flex-col gap-4">
              <NavLink to="/">
                <img src={logo} alt="Scalgent Logo" className="h-[3.75rem] w-auto" />
              </NavLink>
              <p className="text-muted-foreground text-sm">
                Scaling made simple with Scalgent
              </p>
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
                <NavLink to="/case-studies" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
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
                <a 
                  href="tel:+639939092732" 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  +63 993 909 2732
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
    </footer>
  );
};

export default Footer;
