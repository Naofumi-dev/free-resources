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
    description: "Sets Scalgent’s strategic direction and leads the company in building long-term, sustainable operational partnerships with clients. Focused on growth, alignment, and delivering real business impact.",
  },
  {
    name: "Aileen",
    role: "Chief Operating Officer (COO)",
    image: aileenImage,
    description: "Transforms complex, manual workflows into clear, scalable systems that keep both Scalgent and its clients operating smoothly. With experience in risk underwriting, client support, and CRM operations, she brings a detail-oriented, people-first approach that ensures clean data, reliable processes, and steady execution as teams grow.",
  },
  {
    name: "Treske",
    role: "Full Stack Developer",
    image: treskeImage,
    description: "Builds reliable, future-ready web applications and AI-powered solutions that help businesses operate more efficiently. Focused on translating client needs into practical, high-quality systems that are scalable, maintainable, and results-driven.",
  },
  {
    name: "RT",
    role: "Client Acquisition Manager",
    image: rtImage,
    description: "Leads client acquisition efforts by designing and implementing automation-driven systems that streamline outreach, qualification, and follow-up. Brings hands-on experience with tools like n8n, Make, Zapier, GoHighLevel, and AI models to improve conversion efficiency and reduce manual workload.",
  },
  {
    name: "Jayson",
    role: "Senior Automation Critic",
    image: jaysonImage,
    description: "Evaluates existing automations and operational workflows to identify inefficiencies, risks, and improvement opportunities. Focuses on refining systems to increase reliability, performance, and time savings.",
  },
  {
    name: "Cholo",
    role: "Automation Engineer",
    image: choloImage,
    description: "Designs and builds robust automation architectures using n8n, Make, and GoHighLevel. Specializes in creating scalable, well-structured workflows that support complex business operations.",
  },
  {
    name: "Armageddon",
    role: "Technical SEO Specialist",
    image: armageddonImage,
    description: "Develops and implements technical SEO strategies that improve site performance, crawlability, and long-term organic visibility. Focused on sustainable growth through solid technical foundations.",
  },
  {
    name: "Dawn",
    role: "SEO Specialist",
    image: dawnImage,
    description: "Improves website performance and search visibility through SEO best practices, platform optimization, and targeted technical enhancements. Works with WordPress and Shopify sites to ensure they are fast, optimized, and search-engine friendly.",
  },
  {
    name: "Arthur",
    role: "Automation Engineer",
    image: arthurImage,
    description: "Connects platforms, tools, and data sources to create seamless end-to-end workflows. Focused on reducing manual effort and ensuring systems communicate reliably across the organization.",
  },
  {
    name: "Reniel",
    role: "Senior Digital Marketing Specialist",
    image: renielImage,
    description: "Builds data-driven marketing systems that help businesses generate qualified leads without unnecessary complexity. Specializes in Facebook Ads and AI-powered follow-up workflows that turn traffic into conversations and conversations into customers.",
  },
  {
    name: "Robert",
    role: "Research and Development",
    image: robertImage,
    description: "Explores, tests, and designs new systems and process improvements that enhance internal efficiency and future offerings. Focused on innovation, optimization, and enabling teams to scale effectively.",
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
