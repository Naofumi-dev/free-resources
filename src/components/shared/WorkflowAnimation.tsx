import { useState, useEffect } from "react";
import { Mail, Database, Zap, MessageSquare, BarChart3, Bot } from "lucide-react";

const nodes = [
  { id: "trigger", icon: Mail, label: "Lead Captured", color: "from-green-500/20 to-green-600/10", x: 10, y: 50, delay: 0 },
  { id: "ai", icon: Bot, label: "AI Analysis", color: "from-primary/20 to-primary/10", x: 35, y: 25, delay: 0.3 },
  { id: "database", icon: Database, label: "CRM Update", color: "from-orange-500/20 to-orange-600/10", x: 35, y: 75, delay: 0.3 },
  { id: "automation", icon: Zap, label: "Automation", color: "from-yellow-500/20 to-yellow-600/10", x: 60, y: 50, delay: 0.6 },
  { id: "message", icon: MessageSquare, label: "Follow-up", color: "from-purple-500/20 to-purple-600/10", x: 85, y: 25, delay: 0.9 },
  { id: "analytics", icon: BarChart3, label: "Analytics", color: "from-cyan-500/20 to-cyan-600/10", x: 85, y: 75, delay: 0.9 },
];

const connections = [
  { from: "trigger", to: "ai" },
  { from: "trigger", to: "database" },
  { from: "ai", to: "automation" },
  { from: "database", to: "automation" },
  { from: "automation", to: "message" },
  { from: "automation", to: "analytics" },
];

const WorkflowAnimation = () => {
  const [activeNode, setActiveNode] = useState(0);
  const [flowingConnections, setFlowingConnections] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const connectionOrder = [
      ["trigger-ai", "trigger-database"],
      ["ai-automation", "database-automation"],
      ["automation-message", "automation-analytics"],
    ];
    
    const step = Math.floor(activeNode / 2) % connectionOrder.length;
    setFlowingConnections(connectionOrder[step] || []);
  }, [activeNode]);

  const getNodePosition = (id: string) => {
    const node = nodes.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <div 
      className="relative w-full h-full min-h-[400px] lg:min-h-[500px]"
      style={{
        perspective: "1000px",
      }}
    >
      {/* 3D tilted container */}
      <div
        className="absolute inset-0"
        style={{
          transform: "rotateX(8deg) rotateY(-12deg) rotateZ(2deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
          <defs>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {connections.map((conn) => {
            const from = getNodePosition(conn.from);
            const to = getNodePosition(conn.to);
            const connectionId = `${conn.from}-${conn.to}`;
            const isFlowing = flowingConnections.includes(connectionId);
            
            return (
              <g key={connectionId}>
                {/* Base line */}
                <line
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke="hsl(var(--border))"
                  strokeWidth="2"
                  strokeOpacity="0.4"
                />
                {/* Animated flow line */}
                <line
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke="url(#flowGradient)"
                  strokeWidth="2"
                  strokeDasharray="8 16"
                  className={`transition-opacity duration-300 ${isFlowing ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    animation: isFlowing ? 'flowDash 1s linear infinite' : 'none',
                  }}
                />
              </g>
            );
          })}
        </svg>

        {/* Nodes - n8n style */}
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isActive = index <= activeNode;
          
          return (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer"
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                animation: `fadeInNode 0.5s ease-out ${node.delay}s both`,
              }}
            >
              {/* Hover glow effect */}
              <div
                className={`absolute inset-0 rounded-lg blur-xl transition-all duration-300 ${
                  isActive ? 'bg-primary/15 scale-150' : 'bg-transparent scale-100'
                } group-hover:bg-primary/25 group-hover:scale-[1.8]`}
              />
              
              {/* n8n-style node card */}
              <div
                className={`relative bg-card rounded-lg overflow-hidden transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:shadow-primary/20 ${
                  isActive
                    ? 'shadow-lg shadow-primary/10'
                    : ''
                }`}
                style={{
                  minWidth: '90px',
                }}
              >
                {/* Node header bar (n8n style) */}
                <div className={`h-1.5 bg-gradient-to-r ${node.color} group-hover:opacity-100 transition-opacity`} />
                
                {/* Node content */}
                <div className="p-3 border border-t-0 border-border/40 rounded-b-lg group-hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-center mb-2">
                    <div
                      className={`w-8 h-8 rounded-md flex items-center justify-center transition-all duration-300 bg-gradient-to-br ${node.color} group-hover:scale-110`}
                    >
                      <Icon
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isActive ? 'text-foreground' : 'text-muted-foreground'
                        } group-hover:text-primary`}
                      />
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-medium whitespace-nowrap block text-center transition-colors duration-300 ${
                      isActive ? 'text-foreground' : 'text-muted-foreground'
                    } group-hover:text-foreground`}
                  >
                    {node.label}
                  </span>
                </div>
                
                {/* Pulse ring when active */}
                {isActive && (
                  <div className="absolute inset-0 rounded-lg border border-primary/30 animate-ping opacity-10" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes flowDash {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes fadeInNode {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default WorkflowAnimation;
