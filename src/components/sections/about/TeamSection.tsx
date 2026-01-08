import { motion } from "framer-motion";

import kierImage from "@/assets/team/kier-siquete.jpg";
import aileenImage from "@/assets/team/aileen.png";
import treskeImage from "@/assets/team/treske.png";
import rtImage from "@/assets/team/rt.png";
import jaysonImage from "@/assets/team/jayson-ramos.jpg";
import choloImage from "@/assets/team/cholo-mercado.jpg";
import armageddonImage from "@/assets/team/armageddon-vivas.jpg";
import dawnImage from "@/assets/team/dawn-solomon.jpg";
import arthurImage from "@/assets/team/arthur-kim-pisano.jpg";
import renielImage from "@/assets/team/reniel.png";
import robertImage from "@/assets/team/robert-cabras.jpg";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

const team: TeamMember[] = [
  {
    name: "Kier",
    role: "Founder | CEO",
    image: kierImage,
    description: "Leads Scalgent's vision of building sustainable operational partnerships.",
  },
  {
    name: "Aileen",
    role: "Chief Operating Officer (COO)",
    image: aileenImage,
    description: "Expert in turning messy manual workflows into simple, practical systems that enable growing teams to scale with confidence.",
  },
  {
    name: "Treske",
    role: "Full Stack Developer",
    image: treskeImage,
    description: "Delivers innovative, reliable web and AI automation solutions to help businesses operate smarter and stand out online.",
  },
  {
    name: "RT",
    role: "Client Acquisition Manager",
    image: rtImage,
    description: "Builds scalable automations to simplify workflows and is passionate about entrepreneurial system building and technology.",
  },
  {
    name: "Jayson",
    role: "Senior Automation Critic",
    image: jaysonImage,
    description: "Identifies inefficiencies and implements improvements that save time.",
  },
  {
    name: "Cholo",
    role: "Automation Engineer",
    image: choloImage,
    description: "BSIT student combining technical knowledge with practical n8n, Make, and Zapier solutions to eliminate repetitive tasks.",
  },
  {
    name: "Armageddon",
    role: "Technical SEO Specialist",
    image: armageddonImage,
    description: "SEO Specialist turned Systems Engineer building systems to help you focus on revenue by automating manual reporting and chasing.",
  },
  {
    name: "Dawn",
    role: "SEO Specialist",
    image: dawnImage,
    description: "Delivers AI automation and tech solutions that boost efficiency, specializing in WordPress, Shopify, and SEO performance.",
  },
  {
    name: "Arthur",
    role: "Automation Engineer",
    image: arthurImage,
    description: "Connects systems and tools to create seamless operational workflows.",
  },
  {
    name: "Reniel",
    role: "Senior Digital Marketing Specialist",
    image: renielImage,
    description: "Facebook Ads and AI automation expert focused on building data-driven systems that turn traffic into real conversations.",
  },
  {
    name: "Robert",
    role: "Research and Development",
    image: robertImage,
    description: "Designs systems that streamline workflows and enable teams to focus on growth.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
            The Team
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            People who care.
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Experienced professionals committed to your success. We bring reliability, 
            expertise, and a genuine investment in helping your business thrive.
          </p>
        </motion.div>

        {/* Team centered layout */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-16 lg:gap-x-12">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group text-center w-full max-w-[280px] sm:w-[200px]"
            >
              {/* Thumbnail */}
              <div className="relative mb-4">
                <div className="w-16 h-16 mx-auto rounded-2xl overflow-hidden bg-muted">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 w-16 h-16 mx-auto rounded-2xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                />
              </div>

              {/* Info */}
              <h3 className="font-semibold text-sm text-foreground mb-0.5 group-hover:text-primary transition-colors">
                {member.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-2">{member.role}</p>
              <p className="text-xs text-muted-foreground/70 leading-relaxed hidden sm:block">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
