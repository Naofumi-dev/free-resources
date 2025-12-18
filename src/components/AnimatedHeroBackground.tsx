import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const AnimatedHeroBackground = (): JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<Node[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width = canvas.offsetWidth * DPR;
      canvas.height = canvas.offsetHeight * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const NODE_COUNT = 9;
    const MAX_SPEED = 0.25;
    const ATTRACTION_RADIUS = 180;

    const createNode = (): Node => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * MAX_SPEED,
      vy: (Math.random() - 0.5) * MAX_SPEED,
      radius: 6 + Math.random() * 8,
    });

    nodesRef.current = Array.from({ length: NODE_COUNT }, createNode);

    let raf = 0;

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      // Soft background glow
      const bg = ctx.createRadialGradient(
        w * 0.6,
        h * 0.4,
        0,
        w * 0.6,
        h * 0.4,
        Math.max(w, h)
      );
      bg.addColorStop(0, "rgba(140,170,255,0.05)");
      bg.addColorStop(1, "rgba(140,170,255,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      nodesRef.current.forEach((node, i) => {
        // Interaction
        nodesRef.current.forEach((other, j) => {
          if (i === j) return;

          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < ATTRACTION_RADIUS && dist > 0.01) {
            const force = (ATTRACTION_RADIUS - dist) / ATTRACTION_RADIUS;
            node.vx += (dx / dist) * force * 0.002;
            node.vy += (dy / dist) * force * 0.002;
          }
        });

        // Movement
        node.x += node.vx;
        node.y += node.vy;

        // Boundary wrap
        if (node.x < -50) node.x = w + 50;
        if (node.x > w + 50) node.x = -50;
        if (node.y < -50) node.y = h + 50;
        if (node.y > h + 50) node.y = -50;

        // Draw node
        const gradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          node.radius * 4
        );

        gradient.addColorStop(
          0,
          "rgba(180,210,255,0.35)"
        );
        gradient.addColorStop(
          1,
          "rgba(180,210,255,0)"
        );

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(200,220,255,0.6)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default AnimatedHeroBackground;
