import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Target, Zap, Award, Rocket, CheckCircle, TrendingUp, ArrowRight, Lightbulb, Handshake } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import BackgroundBeams from "@/components/BackgroundBeams";
import CalendlyModal from "@/components/CalendlyModal";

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

const About = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-center overflow-hidden">
          <BackgroundBeams className="opacity-40" />
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="text-sm font-medium text-primary tracking-wider uppercase mb-4 block">About Scalgent</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Building Smarter Operations for{" "}
                <span className="gradient-text">Growing Businesses</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                We transform manual processes into intelligent systems that scale with your ambitions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section - Problem & Solution Split */}
        <section className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-medium text-primary tracking-wider uppercase mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold">
                Built by <span className="gradient-text">Operators</span>, for Operators
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Problem Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="h-full bg-card/50 backdrop-blur-sm border border-destructive/20 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-destructive/50 to-destructive/20" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-destructive" />
                    </div>
                    <h3 className="text-xl font-bold text-destructive">The Problem We Found</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Most traditional businesses still run their digital marketing and SOPs the slow, manual way. 
                    It wastes time, adds operational stress, and limits revenue—while AI-ready competitors move faster every day.
                  </p>
                </div>
              </motion.div>

              {/* Solution Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative"
              >
                <div className="h-full bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-secondary/50" />
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-primary">How Scalgent Closes the Gap</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We design AI-powered marketing systems and automated SOPs that streamline work, 
                    remove repetitive tasks, and make scaling easier. No more bottlenecks, just growth.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision - Modern Minimalist Rows */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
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

            <div className="max-w-4xl mx-auto space-y-8">
              {/* Mission Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6 p-8 rounded-2xl border border-border/30 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
                      <Target className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">Mission</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {visionMission.mission}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Vision Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6 p-8 rounded-2xl border border-border/30 bg-card/30 backdrop-blur-sm hover:border-secondary/30 transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center border border-secondary/20">
                      <Zap className="w-8 h-8 text-secondary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">Vision</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {visionMission.vision}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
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

        {/* Team Section - Square Grid */}
        <section className="py-24 relative overflow-hidden">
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
                <h2 className="text-3xl md:text-5xl font-bold">The Team</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Engineers, growth hackers, strategists — built by operators, not just coders.
              </p>
            </motion.div>

            {/* Square Grid */}
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {team.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onClick={() => setSelectedMember(member)}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-xl border border-border/50 bg-card/30 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                      <img 
                        src={member.image} 
                        alt={member.role}
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                      
                      {/* Role only */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                        <p className="text-xs md:text-sm font-medium text-foreground/90 line-clamp-2 text-center">{member.role}</p>
                      </div>

                      {/* Hover indicator */}
                      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <ArrowRight className="w-3 h-3 text-primary-foreground" />
                      </div>
                    </div>
                  </motion.div>
                ))}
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
                <div className="w-24 h-24 rounded-xl overflow-hidden mb-5 border-2 border-primary/30 shadow-lg shadow-primary/10">
                  <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-1">{selectedMember.name}</h3>
                <p className="text-primary font-medium text-sm mb-5">{selectedMember.role}</p>
                <p className="text-muted-foreground leading-relaxed">{selectedMember.description}</p>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Closing Section - Partner With Us */}
        <section className="py-24 relative overflow-hidden">
          <BackgroundBeams className="opacity-20" />
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-border/50 rounded-3xl p-8 md:p-12 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 border border-primary/20">
                    <Handshake className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Let's Build Something <span className="gradient-text">Great</span> Together
                  </h2>
                  
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Ready to transform your operations with AI-powered systems? 
                    We're here to help you scale smarter, not harder.
                  </p>
                  
                  <motion.button
                    onClick={() => setIsCalendlyOpen(true)}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start a Conversation
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                  
                  <div className="mt-10 pt-8 border-t border-border/30">
                    <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Free Consultation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Custom Solutions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Full Ownership</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <CalendlyModal 
          isOpen={isCalendlyOpen} 
          onClose={() => setIsCalendlyOpen(false)} 
        />
      </main>

      <Footer />
    </div>
  );
};

export default About;
