import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

// Network/ecosystem illustration
const EcosystemIllustration = () => {
  const nodes = [
    { x: 50, y: 50, size: 12, label: "Growth" },
    { x: 20, y: 30, size: 8, label: "" },
    { x: 80, y: 25, size: 10, label: "" },
    { x: 30, y: 70, size: 9, label: "" },
    { x: 75, y: 65, size: 8, label: "" },
    { x: 15, y: 55, size: 6, label: "" },
    { x: 85, y: 45, size: 7, label: "" },
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [1, 5], [2, 6], [3, 4], [1, 3],
  ];

  return (
    <div className="relative w-full max-w-md aspect-square mx-auto">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        {/* Connections */}
        {connections.map(([from, to], i) => (
          <motion.line
            key={i}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
            stroke="hsl(var(--primary) / 0.2)"
            strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1 }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.g key={i}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.size / 2}
              fill={i === 0 ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.3)"}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            />
            {/* Pulse effect on center node */}
            {i === 0 && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size / 2}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.5"
                animate={{ r: [node.size / 2, node.size, node.size / 2], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            )}
          </motion.g>
        ))}
      </svg>

      {/* Floating labels */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
      >
        <span className="text-xs font-mono text-primary/60 uppercase tracking-wider">Resilience</span>
      </motion.div>
    </div>
  );
};

const VisionSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 flex justify-center lg:justify-start"
          >
            <EcosystemIllustration />
          </motion.div>

          <motion.div {...fadeInUp} className="order-1 lg:order-2">
            <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
              Our Vision
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Systemic
              <br />
              <span className="text-muted-foreground">resilience.</span>
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-lg">
              A world where businesses thrive through strong, well-supported operations — 
              empowered by clear systems that enable growth, resilience, and long-term success.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
