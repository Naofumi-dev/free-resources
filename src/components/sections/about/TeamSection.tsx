import { motion } from "framer-motion";

import kierImage from "@/assets/team/kier-siquete.jpg";
import robertImage from "@/assets/team/robert-cabras.jpg";
import armageddonImage from "@/assets/team/armageddon-vivas.jpg";
import dawnImage from "@/assets/team/dawn-solomon.jpg";
import arthurImage from "@/assets/team/arthur-kim-pisano.jpg";
import choloImage from "@/assets/team/cholo-mercado.jpg";
import jaysonImage from "@/assets/team/jayson-ramos.jpg";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

const team: TeamMember[] = [
  {
    name: "Kier Siquete",
    role: "Founder & CEO",
    image: kierImage,
    description: "Leads Scalgent's vision of building sustainable operational partnerships.",
  },
  {
    name: "Robert Cabras",
    role: "Operations Specialist",
    image: robertImage,
    description: "Designs systems that streamline workflows and enable teams to focus on growth.",
  },
  {
    name: "Armageddon Vivas",
    role: "SEO & Digital Strategy",
    image: armageddonImage,
    description: "Builds visibility strategies that drive sustainable organic growth.",
  },
  {
    name: "Dawn Solomon",
    role: "Solutions Architect",
    image: dawnImage,
    description: "Creates tailored solutions for e-commerce and digital platforms.",
  },
  {
    name: "Arthur Kim",
    role: "Integration Specialist",
    image: arthurImage,
    description: "Connects systems and tools to create seamless operational workflows.",
  },
  {
    name: "Cholo Mercado",
    role: "Technical Lead",
    image: choloImage,
    description: "Oversees technical architecture and ensures reliable system performance.",
  },
  {
    name: "Jayson Ramos",
    role: "Process Analyst",
    image: jaysonImage,
    description: "Identifies inefficiencies and implements improvements that save time.",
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

        {/* Team grid with thumbnails */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6 lg:gap-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group text-center"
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
