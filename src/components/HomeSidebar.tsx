import { useState } from "react";
import { Home, Sparkles, Cog, GitBranch, Users, Trophy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoIcon from "@/assets/logo-icon.png";
import CalendlyModal from "@/components/CalendlyModal";

const navItems = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "value", icon: Sparkles, label: "Value" },
  { id: "services", icon: Cog, label: "Services" },
  { id: "process", icon: GitBranch, label: "Process" },
  { id: "audience", icon: Users, label: "Audience" },
  { id: "success", icon: Trophy, label: "Success" },
  { id: "footer", icon: Mail, label: "Contact" },
];

interface HomeSidebarProps {
  activeSection: number;
  onNavigate: (index: number) => void;
  showSidebar?: boolean;
}

const HomeSidebar = ({ activeSection, onNavigate, showSidebar = true }: HomeSidebarProps) => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <>
      <div className={`fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-2 bg-background/80 backdrop-blur-md rounded-full py-4 px-2 border border-border/50 shadow-lg transition-all duration-500 ease-out ${showSidebar ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0 pointer-events-none"}`}>
        {/* Logo at top */}
        <a href="/" className="mb-4 p-1">
          <img src={logoIcon} alt="Scalgent" className="w-8 h-8" />
        </a>

        {/* Navigation items */}
        {navItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onNavigate(index)}
            className={`group relative p-2.5 rounded-full transition-all duration-300 ${
              activeSection === index
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {/* Tooltip */}
            <span className="absolute left-full ml-3 px-3 py-1.5 rounded-md bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Let's Talk button - bottom right */}
      <div className={`fixed bottom-6 right-6 z-50 hidden lg:block transition-all duration-500 ease-out ${showSidebar ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"}`}>
        <Button 
          variant="hero" 
          size="lg" 
          onClick={() => setIsCalendlyOpen(true)}
          className="shadow-lg hover:shadow-xl transition-shadow"
        >
          Let's Talk
        </Button>
      </div>

      <CalendlyModal 
        isOpen={isCalendlyOpen} 
        onClose={() => setIsCalendlyOpen(false)} 
      />
    </>
  );
};

export default HomeSidebar;
