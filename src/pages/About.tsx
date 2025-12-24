import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Target, Zap, Award, Rocket, CheckCircle, TrendingUp, ArrowRight } from "lucide-react";
import { useState, useId } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import BackgroundBeams from "@/components/BackgroundBeams";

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
    description:
      "Kier is a visionary entrepreneur who began in digital marketing, helping businesses succeed online. He later recognized that manual, repetitive work slows growth, and launched Scalgent to bring smarter systems that free businesses to scale faster.",
    image: kierImage,
  },
  {
    name: "Robert Cabras",
    firstName: "Robert",
    role: "AI Automation Specialist",
    description:
      "Robert transforms complex, time-draining tasks into smooth automated workflows. With experience in real estate operations and technical VA roles, he is skilled at solving real business problems quickly. Outside work, he stays active through running, hiking, and outdoor adventures.",
    image: robertImage,
  },
  {
    name: "Armageddon Vivas",
    firstName: "Armageddon",
    role: "SEO Expert & AI Automation Specialist",
    description:
      "Armageddon believes time is a company's most valuable asset. He builds automation and SEO systems that eliminate tedious work like data entry and follow-ups, enabling teams to focus on profit, performance, and rest.",
    image: armageddonImage,
  },
  {
    name: "Dawn Solomon",
    firstName: "Dawn",
    role: "SEO Expert & AI Automation Specialist",
    description:
      "Dawn builds AI-driven systems that improve efficiency and strengthen online visibility. He specializes in WordPress, Shopify, and SEO strategies that help businesses grow faster.",
    image: dawnImage,
  },
  {
    name: "Arthur Kim Pisano",
    firstName: "Arthur",
    role: "AI Automation Specialist & GHL Specialist",
    description:
      "Kim Arthur creates smart automations, API connections, and streamlined GHL funnels that help businesses operate cleaner and scale faster. Beyond tech, he enjoys camping, outdoor sports, cooking, brewing coffee, and spending time with family.",
    image: arthurImage,
  },
  {
    name: "Cholo Mercado",
    firstName: "Cholo",
    role: "IT & AI Automation Specialist",
    description:
      "Cholo streamlines business operations by replacing repetitive tasks with smart automations. Currently studying BSIT, he applies his skills using tools like n8n, Make, Zapier, and GoHighLevel. Outside work, he enjoys basketball, cooking, gaming, and singing.",
    image: choloImage,
  },
  {
    name: "Jayson Ramos",
    firstName: "Jayson",
    role: "Workflow Critic | AI Automation Specialist",
    description:
      "Creates automated workflows that eliminate repetitive tasks and improve how businesses operate. Skilled in building practical AI-powered systems that support growth and efficiency. He enjoys playing basketball and watching movies with his wife and daughter.",
    image: jaysonImage,
  },
];

const visionMission = {
  mission:
    "Scalgent partners with businesses to strengthen their operations by solving real problems, building practical systems, and enabling teams to work smarter, scale confidently, and succeed sustainably.",
  vision:
    "A world where businesses thrive through strong, well-supported operations — empowered by clear systems that enable growth, resilience, and long-term success.",
};

const differentiators = [
  {
    icon: Target,
    title: "Goal-Focused, Not Just Tech-Focused",
    description: "We don't just build AI systems—we help you reach your goals and dreams using AI as the vehicle.",
  },
  {
    icon: Rocket,
    title: "Strategy + Execution",
    description: "We don't just plan—we build and implement.",
  },
  {
    icon: TrendingUp,
    title: "Scale-Ready Architecture",
    description: "Systems designed to grow with your business.",
  },
  {
    icon: CheckCircle,
    title: "Optimization Never Ends",
    description: "Continuous improvement is built into our process.",
  },
  {
    icon: Award,
    title: "You Own Everything",
    description: "Full ownership of all systems and processes we create.",
  },
];

const journeySteps = [
  {
    id: "current",
    label: "Current State",
    title: "Where You Are Now",
    description: "Manual processes, scattered systems, and teams stretched thin. Growth feels slow and operations drain your energy.",
  },
  {
    id: "problem",
    label: "The Gap",
    title: "What's Holding You Back",
    description: "Disconnected workflows, repetitive tasks, and lack of automation create bottlenecks that limit your potential.",
  },
  {
    id: "next",
    label: "Next Level",
    title: "Your AI-Powered Future",
    description: "Streamlined operations, intelligent automation, and systems that scale with you. Your team focuses on growth, not busywork.",
  },
];

const About = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />

      <main className="pt-16">
        {/* Hero Section - Reimagined */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
          <BackgroundBeams className="opacity-40" />
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-6 relative z-10">
            {/* Mobile/Tablet: Text only */}
            <div className="lg:hidden text-center max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  From Where You Are to{" "}
                  <span className="gradient-text">Where You Could Be</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  We bridge the gap between manual operations and AI-powered efficiency. 
                  Your business deserves systems that scale with your ambitions.
                </p>
              </motion.div>
            </div>

            {/* Desktop: Interactive Journey Line */}
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h1 className="text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                  Your Journey to{" "}
                  <span className="gradient-text">Operational Excellence</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Click or hover on each stage to see how we transform your operations
                </p>
              </motion.div>

              {/* Journey Line Visualization */}
              <div className="relative max-w-5xl mx-auto mt-8">
                {/* The horizontal line container */}
                <div className="relative h-48 flex items-center justify-center">
                  {/* Main ground line */}
                  <motion.div 
                    className="absolute left-0 right-0 top-1/2 h-[3px] bg-gradient-to-r from-muted-foreground/30 via-primary/60 to-secondary/80"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    style={{ transformOrigin: 'left' }}
                  />

                  {/* Gap glow effect in center */}
                  <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 rounded-full blur-3xl bg-primary/15"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  {/* Journey step markers */}
                  {journeySteps.map((step, index) => {
                    const leftPosition = index === 0 ? "5%" : index === 1 ? "50%" : "95%";
                    const isActive = activeStep === step.id;
                    
                    return (
                      <motion.div
                        key={step.id}
                        className="absolute top-1/2 flex flex-col items-center cursor-pointer group"
                        style={{ left: leftPosition, transform: 'translate(-50%, -50%)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                        onMouseEnter={() => setActiveStep(step.id)}
                        onMouseLeave={() => setActiveStep(null)}
                        onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                      >
                        {/* Marker node */}
                        <motion.div
                          className={`w-6 h-6 rounded-full border-3 transition-all duration-300 shadow-lg ${
                            isActive 
                              ? "bg-primary border-primary scale-150 shadow-primary/50" 
                              : "bg-card border-primary/50 group-hover:border-primary group-hover:scale-125 group-hover:bg-primary/20"
                          }`}
                        />
                        
                        {/* Label below marker */}
                        <motion.div
                          className={`mt-6 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                            isActive 
                              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                              : "bg-card border border-border/50 text-muted-foreground group-hover:bg-muted group-hover:text-foreground group-hover:border-primary/30"
                          }`}
                        >
                          {step.label}
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Expanded content panel */}
                <AnimatePresence mode="wait">
                  {activeStep && (
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, y: 20, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-8"
                    >
                      {journeySteps.filter(s => s.id === activeStep).map(step => (
                        <div 
                          key={step.id}
                          className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-2xl mx-auto text-center"
                        >
                          <h3 className="text-2xl font-bold mb-3 gradient-text">{step.title}</h3>
                          <p className="text-muted-foreground text-lg">{step.description}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story - Minimalist */}
        <section className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-medium text-primary tracking-wider uppercase mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Built by <span className="gradient-text">Operators</span>, for Operators
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Most traditional businesses still run their digital marketing and SOPs the slow, manual way. 
                  It wastes time, adds operational stress, and limits revenue—while AI-ready competitors move faster every day.
                </p>
                <p className="font-semibold text-foreground text-xl">
                  Scalgent was built to close that gap.
                </p>
                <p>
                  We design AI-powered marketing systems and automated SOPs that streamline work, 
                  remove repetitive tasks, and make scaling easier.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision - Powerful Design */}
        <section className="py-24 relative overflow-hidden">
          {/* Background gradient orbs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold">
                What Drives <span className="gradient-text">Us</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Mission Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-10 h-full hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Target className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">Our Mission</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {visionMission.mission}
                  </p>
                </div>
              </motion.div>

              {/* Vision Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                <div className="relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-10 h-full hover:border-secondary/30 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                      <Zap className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">Our Vision</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {visionMission.vision}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different - Redesigned */}
        <section className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-sm font-medium text-primary tracking-wider uppercase mb-4 block">Our Edge</span>
              <h2 className="text-3xl md:text-5xl font-bold">
                What Makes Us <span className="gradient-text">Different</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
              {differentiators.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="relative h-full bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-bold mb-2 text-lg">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section - Grid Layout */}
        <section className="py-24 relative overflow-hidden">
          {/* Background effect */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users className="w-8 h-8 text-primary" />
                <h2 className="text-3xl md:text-5xl font-bold">Meet Our Team</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Engineers, growth hackers, strategists — built by operators, not just coders.
              </p>
            </motion.div>

            {/* Hexagonal-inspired grid layout */}
            <div className="max-w-6xl mx-auto">
              {/* First row - 4 members */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                {team.slice(0, 4).map((member, index) => (
                  <TeamCard 
                    key={member.name} 
                    member={member} 
                    index={index}
                    onClick={() => setSelectedMember(member)}
                  />
                ))}
              </div>
              
              {/* Second row - 3 members centered */}
              <div className="flex justify-center gap-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl">
                  {team.slice(4).map((member, index) => (
                    <TeamCard 
                      key={member.name} 
                      member={member} 
                      index={index + 4}
                      onClick={() => setSelectedMember(member)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Member Dialog */}
        <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
          <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-xl border-border/50">
            <DialogHeader>
              <DialogTitle className="sr-only">{selectedMember?.name}</DialogTitle>
            </DialogHeader>
            {selectedMember && (
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-2xl overflow-hidden mb-5 border-2 border-primary/30 shadow-lg shadow-primary/10">
                  <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-1">{selectedMember.name}</h3>
                <p className="text-primary font-medium text-sm mb-5">{selectedMember.role}</p>
                <p className="text-muted-foreground leading-relaxed">{selectedMember.description}</p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
};

// Team Card Component
const TeamCard = ({ 
  member, 
  index, 
  onClick 
}: { 
  member: TeamMember; 
  index: number; 
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
        {/* Image container */}
        <div className="aspect-[3/4] overflow-hidden">
          <img 
            src={member.image} 
            alt={member.firstName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        </div>
        
        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-bold text-lg text-foreground mb-1">{member.firstName}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{member.role}</p>
        </div>

        {/* Hover indicator */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <ArrowRight className="w-4 h-4 text-primary" />
        </div>
      </div>
    </motion.div>
  );
};

export default About;
