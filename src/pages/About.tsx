import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Target, Zap, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import kierImage from "@/assets/team/kier-siquete.jpg";
import robertImage from "@/assets/team/robert-cabras.jpg";
import armageddonImage from "@/assets/team/armageddon-vivas.jpg";
import dawnImage from "@/assets/team/dawn-solomon.jpg";
import arthurImage from "@/assets/team/arthur-kim-pisano.jpg";
import choloImage from "@/assets/team/cholo-mercado.jpg";
import jaysonImage from "@/assets/team/jayson-ramos.jpg";

interface TeamMember {
  name: string;
  firstName: string;
  role: string;
  description: string;
  image: string;
}

const team: TeamMember[] = [
  {
    name: "Kier Siquete",
    firstName: "Kier",
    role: "Founder & CEO",
    description: "Kier is a visionary entrepreneur who began in digital marketing, helping businesses succeed online. He later recognized that manual, repetitive work slows growth, and launched Scalgent to bring smarter systems that free businesses to scale faster.",
    image: kierImage,
  },
  {
    name: "Robert Cabras",
    firstName: "Robert",
    role: "AI Automation Specialist",
    description: "Robert transforms complex, time-draining tasks into smooth automated workflows. With experience in real estate operations and technical VA roles, he is skilled at solving real business problems quickly. Outside work, he stays active through running, hiking, and outdoor adventures.",
    image: robertImage,
  },
  {
    name: "Armageddon Vivas",
    firstName: "Armageddon",
    role: "SEO Expert & AI Automation Specialist",
    description: "Armageddon believes time is a company's most valuable asset. He builds automation and SEO systems that eliminate tedious work like data entry and follow-ups, enabling teams to focus on profit, performance, and rest.",
    image: armageddonImage,
  },
  {
    name: "Dawn Solomon",
    firstName: "Dawn",
    role: "SEO Expert & AI Automation Specialist",
    description: "Dawn builds AI-driven systems that improve efficiency and strengthen online visibility. He specializes in WordPress, Shopify, and SEO strategies that help businesses grow faster.",
    image: dawnImage,
  },
  {
    name: "Arthur Kim Pisano",
    firstName: "Arthur",
    role: "AI Automation Specialist & GHL Specialist",
    description: "Kim Arthur creates smart automations, API connections, and streamlined GHL funnels that help businesses operate cleaner and scale faster. Beyond tech, he enjoys camping, outdoor sports, cooking, brewing coffee, and spending time with family.",
    image: arthurImage,
  },
  {
    name: "Cholo Mercado",
    firstName: "Cholo",
    role: "IT & AI Automation Specialist",
    description: "Cholo streamlines business operations by replacing repetitive tasks with smart automations. Currently studying BSIT, he applies his skills using tools like n8n, Make, Zapier, and GoHighLevel. Outside work, he enjoys basketball, cooking, gaming, and singing.",
    image: choloImage,
  },
  {
    name: "Jayson Ramos",
    firstName: "Jayson",
    role: "Workflow Critic | AI Automation Specialist",
    description: "Creates automated workflows that eliminate repetitive tasks and improve how businesses operate. Skilled in building practical AI-powered systems that support growth and efficiency. He enjoys playing basketball and watching movies with his wife and daughter.",
    image: jaysonImage,
  },
];

const visionCards = [
  {
    title: "Systemize Every Business",
    description: "From startups to established enterprises, we build the operational backbone you need.",
    icon: Target,
  },
  {
    title: "Be the Tech Backbone",
    description: "Supporting the boldest brands with infrastructure that scales with their ambition.",
    icon: Zap,
  },
  {
    title: "Turn Founders Into Operators",
    description: "Empowering business owners to focus on growth while systems handle the rest.",
    icon: Users,
  },
];

const differentiators = [
  { title: "Strategy + Execution", description: "We don't just plan—we build and implement." },
  { title: "Scale-Ready Architecture", description: "Systems designed to grow with your business." },
  { title: "Optimization Never Ends", description: "Continuous improvement is built into our process." },
  { title: "Local Insight, Global Standards", description: "Understanding local needs with world-class execution." },
  { title: "You Own Everything", description: "Full ownership of all systems and processes we create." },
];

const About = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? team.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === team.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 400);
  };

  const getCardStyle = (position: number) => {
    const baseTransition = "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
    
    if (position === 0) {
      return {
        transform: "translateX(0) scale(1)",
        opacity: 1,
        zIndex: 10,
        transition: baseTransition,
      };
    } else if (position === -1) {
      return {
        transform: "translateX(-120%) scale(0.85)",
        opacity: 0.5,
        zIndex: 5,
        transition: baseTransition,
      };
    } else if (position === 1) {
      return {
        transform: "translateX(120%) scale(0.85)",
        opacity: 0.5,
        zIndex: 5,
        transition: baseTransition,
      };
    }
    return {
      transform: "translateX(0) scale(0.7)",
      opacity: 0,
      zIndex: 0,
      transition: baseTransition,
    };
  };

  const getPositionForMember = (memberIndex: number) => {
    const diff = memberIndex - currentIndex;
    const wrappedDiff = ((diff + team.length + Math.floor(team.length / 2)) % team.length) - Math.floor(team.length / 2);
    
    if (wrappedDiff === 0) return 0;
    if (wrappedDiff === -1 || (wrappedDiff === team.length - 1)) return -1;
    if (wrappedDiff === 1 || (wrappedDiff === -(team.length - 1))) return 1;
    return wrappedDiff > 0 ? 2 : -2;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            How <span className="gradient-text">Scalgent</span> was born
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Most traditional businesses still run their digital marketing and SOPs the slow, manual way. It wastes time, adds operational stress, and limits revenue — while AI-ready competitors move faster every day.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            Scalgent was built to close that gap.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            We design AI-powered marketing systems and automated SOPs that streamline work, remove repetitive tasks, and make scaling easier. With real operator experience, we focus on solutions that actually help teams grow in the real world.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            We partner with brands ready to modernize their processes, save hours every week, and scale confidently with AI. If growth is the goal, Scalgent makes it achievable.
          </p>
        </section>

        {/* Meet Our Team Section - Carousel Style */}
        <section className="py-20 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="w-6 h-6 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold">Our Team</h2>
              </div>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Engineers, growth hackers, designers, strategists — built by operators, not just coders.
              </p>
            </div>

            {/* Carousel */}
            <div className="relative flex items-center justify-center h-[420px]">
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                disabled={isAnimating}
                className="absolute left-0 md:left-8 z-20 w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center text-foreground hover:bg-muted/80 transition-all disabled:opacity-50"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Cards Container */}
              <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
                {team.map((member, index) => {
                  const position = getPositionForMember(index);
                  const isCenter = position === 0;
                  const isVisible = Math.abs(position) <= 1;
                  
                  return (
                    <div
                      key={member.name}
                      onClick={() => isCenter && setSelectedMember(member)}
                      className={`absolute cursor-pointer rounded-2xl overflow-hidden border border-border/50 ${
                        isCenter ? "w-64 md:w-72 h-80 md:h-96 shadow-xl" : "w-48 md:w-56 h-64 md:h-72"
                      }`}
                      style={{
                        ...getCardStyle(position),
                        pointerEvents: isVisible ? "auto" : "none",
                      }}
                    >
                      <img
                        src={member.image}
                        alt={member.firstName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="absolute right-0 md:right-8 z-20 w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center text-foreground hover:bg-muted/80 transition-all disabled:opacity-50"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Current Member Info */}
            <div className="text-center mt-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                {team[currentIndex].firstName}
              </h3>
              <p className="text-muted-foreground max-w-lg mx-auto text-sm md:text-base">
                {team[currentIndex].role}
              </p>
            </div>
          </div>
        </section>

        {/* Team Member Dialog */}
        <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="sr-only">{selectedMember?.name}</DialogTitle>
            </DialogHeader>
            {selectedMember && (
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-primary/30">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">{selectedMember.name}</h3>
                <p className="text-primary font-medium text-sm mb-4">{selectedMember.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {selectedMember.description}
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Vision Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Target className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">The Vision</h2>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From startups needing streamlined operations... to established businesses ready to scale bigger and faster.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {visionCards.map((card, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-all group"
              >
                <card.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-xl mb-3">{card.title}</h3>
                <p className="text-muted-foreground">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What Makes Us Different Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">What Makes Us Different</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-xl p-6 border border-border/50 hover:border-primary/30 transition-all text-center"
              >
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Scale Smarter</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Let's talk about how we can help streamline your operations and unlock growth.
          </p>
          <Button variant="hero" size="lg" className="text-lg px-12" asChild>
            <a href="#contact">Let's Talk About Your Business</a>
          </Button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
