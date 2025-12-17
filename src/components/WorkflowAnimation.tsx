import { useState, useEffect } from "react";
import { Mail, Database, Zap, MessageSquare, BarChart3, Bot } from "lucide-react";

const nodes = [
  { id: "trigger", icon: Mail, label: "Lead Captured", x: 10, y: 50, delay: 0 },
  { id: "ai", icon: Bot, label: "AI Analysis", x: 35, y: 25, delay: 0.3 },
  { id: "database", icon: Database, label: "CRM Update", x: 35, y: 75, delay: 0.3 },
  { id: "automation", icon: Zap, label: "Automation", x: 60, y: 50, delay: 0.6 },
  { id: "message", icon: MessageSquare, label: "Follow-up", x: 85, y: 25, delay: 0.9 },
  { id: "analytics", icon: BarChart3, label: "Analytics", x: 85, y: 75, delay: 0.9 },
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
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20">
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
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.2" />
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
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeOpacity="0.2"
              />
              {/* Animated flow line */}
              <line
                x1={`${from.x}%`}
                y1={`${from.y}%`}
                x2={`${to.x}%`}
                y2={`${to.y}%`}
                stroke="url(#flowGradient)"
                strokeWidth="3"
                strokeDasharray="10 20"
                className={`transition-opacity duration-300 ${isFlowing ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  animation: isFlowing ? 'flowDash 1s linear infinite' : 'none',
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => {
        const Icon = node.icon;
        const isActive = index <= activeNode;
        
        return (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              animation: `fadeInNode 0.5s ease-out ${node.delay}s both`,
            }}
          >
            {/* Glow effect */}
            <div
              className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 ${
                isActive ? 'bg-primary/30 scale-150' : 'bg-transparent scale-100'
              }`}
            />
            
            {/* Node card */}
            <div
              className={`relative bg-card border-2 rounded-2xl p-4 transition-all duration-500 ${
                isActive
                  ? 'border-primary/50 shadow-lg shadow-primary/20'
                  : 'border-border/50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-all duration-500 ${
                  isActive
                    ? 'bg-gradient-to-br from-primary/20 to-secondary/20'
                    : 'bg-muted'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors duration-500 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                />
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap transition-colors duration-500 ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {node.label}
              </span>
              
              {/* Pulse ring when active */}
              {isActive && (
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/50 animate-ping opacity-20" />
              )}
            </div>
          </div>
        );
      })}

      <style>{`
        @keyframes flowDash {
          from { stroke-dashoffset: 30; }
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
