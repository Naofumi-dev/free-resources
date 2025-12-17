import { useEffect, useRef, useState } from "react";

interface WorkflowNode {
  id: string;
  label: string;
  icon: string;
  x: number;
  y: number;
}

interface Connection {
  from: string;
  to: string;
}

const nodes: WorkflowNode[] = [
  { id: "trigger", label: "New Lead", icon: "⚡", x: 50, y: 120 },
  { id: "ai", label: "AI Analysis", icon: "🤖", x: 200, y: 60 },
  { id: "crm", label: "Update CRM", icon: "📊", x: 200, y: 180 },
  { id: "email", label: "Send Email", icon: "✉️", x: 350, y: 60 },
  { id: "slack", label: "Notify Team", icon: "💬", x: 350, y: 180 },
  { id: "complete", label: "Complete", icon: "✅", x: 500, y: 120 },
];

const connections: Connection[] = [
  { from: "trigger", to: "ai" },
  { from: "trigger", to: "crm" },
  { from: "ai", to: "email" },
  { from: "crm", to: "slack" },
  { from: "email", to: "complete" },
  { from: "slack", to: "complete" },
];

const AnimatedWorkflow = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [animatingConnection, setAnimatingConnection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatingConnection((prev) => (prev + 1) % connections.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const getNodeCenter = (node: WorkflowNode) => ({
    x: node.x + 40,
    y: node.y + 30,
  });

  const getGlowIntensity = (node: WorkflowNode) => {
    const center = getNodeCenter(node);
    const distance = Math.sqrt(
      Math.pow(mousePos.x - center.x, 2) + Math.pow(mousePos.y - center.y, 2)
    );
    const maxDistance = 150;
    return Math.max(0, 1 - distance / maxDistance);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300px] md:h-[400px]"
      onMouseMove={handleMouseMove}
    >
      {/* SVG Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {connections.map((conn, idx) => {
          const fromNode = nodes.find((n) => n.id === conn.from)!;
          const toNode = nodes.find((n) => n.id === conn.to)!;
          const from = getNodeCenter(fromNode);
          const to = getNodeCenter(toNode);
          const isAnimating = idx === animatingConnection;

          return (
            <g key={`${conn.from}-${conn.to}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="hsl(var(--border))"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-40"
              />
              {isAnimating && (
                <circle r="4" fill="hsl(var(--primary))">
                  <animate
                    attributeName="cx"
                    from={from.x}
                    to={to.x}
                    dur="1s"
                    repeatCount="1"
                  />
                  <animate
                    attributeName="cy"
                    from={from.y}
                    to={to.y}
                    dur="1s"
                    repeatCount="1"
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Workflow Nodes */}
      {nodes.map((node) => {
        const glowIntensity = getGlowIntensity(node);
        const isActive = activeNode === node.id;

        return (
          <div
            key={node.id}
            className="absolute transition-all duration-300 ease-out cursor-pointer"
            style={{
              left: node.x,
              top: node.y,
              transform: isActive ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
          >
            {/* Glow Effect */}
            <div
              className="absolute -inset-3 rounded-2xl transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at center, hsl(var(--primary) / ${0.15 + glowIntensity * 0.25}) 0%, transparent 70%)`,
                opacity: 0.5 + glowIntensity * 0.5,
                filter: "blur(8px)",
              }}
            />

            {/* Card */}
            <div
              className={`relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl px-4 py-3 min-w-[80px] text-center transition-all duration-300 ${
                isActive ? "border-primary/50 shadow-lg" : ""
              }`}
              style={{
                boxShadow: glowIntensity > 0.2
                  ? `0 0 ${20 * glowIntensity}px hsl(var(--primary) / ${0.1 * glowIntensity})`
                  : "none",
              }}
            >
              <div className="text-xl mb-1">{node.icon}</div>
              <div className="text-xs font-medium text-foreground/80 whitespace-nowrap">
                {node.label}
              </div>
            </div>
          </div>
        );
      })}

      {/* Ambient Glow following mouse */}
      <div
        className="absolute pointer-events-none rounded-full transition-all duration-150 ease-out"
        style={{
          width: 200,
          height: 200,
          left: mousePos.x - 100,
          top: mousePos.y - 100,
          background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
    </div>
  );
};

export default AnimatedWorkflow;
