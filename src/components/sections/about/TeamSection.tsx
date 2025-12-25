import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";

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

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const team: TeamMember[] = [
  {
    name: "Kier Siquete",
    role: "Founder & CEO",
    image: kierImage,
    description: "Visionary entrepreneur focusing on smarter, autonomous systems.",
  },
  {
    name: "Robert Cabras",
    role: "AI Specialist",
    image: robertImage,
    description: "Transforms complex tasks into smooth automated workflows.",
  },
  {
    name: "Armageddon Vivas",
    role: "SEO & AI",
    image: armageddonImage,
    description: "Builds systems that eliminate tedious work for high performance.",
  },
  {
    name: "Dawn Solomon",
    role: "SEO & AI",
    image: dawnImage,
    description: "Specializes in AI-driven strategies for WordPress and Shopify.",
  },
  {
    name: "Arthur Kim",
    role: "AI & GHL",
    image: arthurImage,
    description: "Creates smart automations and API connections for clean scaling.",
  },
  {
    name: "Cholo Mercado",
    role: "IT & AI",
    image: choloImage,
    description: "Expert in n8n, Make, and GoHighLevel automated architectures.",
  },
  {
    name: "Jayson Ramos",
    role: "Workflow Critic",
    image: jaysonImage,
    description: "Eliminates repetitive tasks to improve daily operations.",
  },
];

const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <>
      <section className="py-32 bg-slate-50">
        <div className="container px-6">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-5xl font-bold tracking-tight">The Operators.</h2>
            <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Active_Members: 07</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                onClick={() => setSelectedMember(member)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl grayscale transition-all duration-700 group-hover:grayscale-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-primary transition-colors">
                  {member.name.split(" ")[0]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
            <DialogContent className="sm:max-w-[450px] p-0 border-none bg-white rounded-3xl overflow-hidden">
              <div className="p-10">
                <img src={selectedMember.image} alt={selectedMember.name} className="w-20 h-20 rounded-2xl grayscale mb-6" />
                <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                <p className="text-primary font-mono text-[10px] uppercase tracking-widest mb-6">
                  {selectedMember.role}
                </p>
                <p className="text-slate-500 font-light leading-relaxed">{selectedMember.description}</p>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
};

export default TeamSection;
