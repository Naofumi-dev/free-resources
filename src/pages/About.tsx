import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Lightbulb, Target, Zap, Award } from "lucide-react";
import { useState } from "react";

const founders = [
  {
    name: "Team Member 1",
    role: "Co-Founder",
    description: "Passionate about building systems that help businesses scale efficiently.",
  },
  {
    name: "Team Member 2",
    role: "Co-Founder",
    description: "Focused on creating seamless automation solutions for growing companies.",
  },
];

const team = [
  { name: "Operations Lead", role: "Operations", description: "" },
  { name: "Systems Architect", role: "Development", description: "" },
  { name: "Client Success Manager", role: "Client Success", description: "" },
  { name: "Automation Specialist", role: "Automation", description: "" },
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
  const [activeTab, setActiveTab] = useState<"founders" | "team">("founders");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Scalgent</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're operators building for operators. Our mission is to help businesses scale smarter through intelligent automation.
          </p>
        </section>

        {/* Meet Our Team Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">Meet Our Team</h2>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Engineers, growth hackers, designers, strategists — built by operators, not just coders.
              Get to know the people behind the build.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center mb-12">
            <div className="flex bg-muted/50 rounded-full p-1">
              <button
                onClick={() => setActiveTab("founders")}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeTab === "founders"
                    ? "bg-background text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                The Founders
              </button>
              <button
                onClick={() => setActiveTab("team")}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeTab === "team"
                    ? "bg-background text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Our Team
              </button>
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {(activeTab === "founders" ? founders : team).map((member, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-primary/10 to-primary/5 border border-border/50 aspect-[3/4] flex flex-col justify-end p-6 hover:border-primary/30 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                <div className="relative z-10">
                  <h3 className="font-bold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                  {member.description && (
                    <p className="text-sm mt-2 text-muted-foreground">{member.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Origin Story Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Lightbulb className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">How Scalgent Was Born</h2>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Before the team met — we were each already building our own empires.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-muted/30 rounded-3xl p-8 md:p-12 border border-border/50">
            <div className="text-center">
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                We started Scalgent because we experienced the pain firsthand. As operators running our own businesses, 
                we spent countless hours on repetitive tasks that should have been automated. We knew there had to be a better way.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Today, we bring that operator's perspective to every project. We don't just build systems — 
                we build the kind of systems we wish we had when we were scaling our own ventures.
              </p>
            </div>
          </div>
        </section>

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
