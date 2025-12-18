import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import WorkflowAnimation from "@/components/WorkflowAnimation";
import CalendlyModal from "@/components/CalendlyModal";

// 3D Tilted Grid with animated light rays
const GridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRays = useRef<Array<{
    x: number;
    y: number;
    direction: 'horizontal' | 'vertical';
    speed: number;
    progress: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize light rays
    const createRay = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      direction: Math.random() > 0.5 ? 'horizontal' as const : 'vertical' as const,
      speed: 1 + Math.random() * 2,
      progress: 0,
      opacity: 0.3 + Math.random() * 0.4,
    });

    lightRays.current = Array.from({ length: 8 }, createRay);

    let animationId: number;
    const gridSpacing = 40;

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      
      ctx.clearRect(0, 0, width, height);

      // Apply 3D perspective transform via drawing
      ctx.save();
      
      // Draw the grid with perspective (left far, right near)
      const perspectiveOriginX = width * 0.2;
      const perspectiveOriginY = height * 0.5;
      
      // Draw vertical lines with perspective
      for (let i = -20; i <= 40; i++) {
        const baseX = i * gridSpacing;
        const perspectiveFactor = 1 + (baseX / width) * 0.8;
        
        const topX = perspectiveOriginX + (baseX - perspectiveOriginX) * 0.6;
        const bottomX = perspectiveOriginX + (baseX - perspectiveOriginX) * 1.4;
        
        ctx.beginPath();
        ctx.moveTo(topX, -50);
        ctx.lineTo(bottomX, height + 50);
        ctx.strokeStyle = `hsla(225, 100%, 50%, ${0.08 * perspectiveFactor})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw horizontal lines with perspective
      for (let i = -10; i <= 30; i++) {
        const baseY = i * gridSpacing;
        
        ctx.beginPath();
        ctx.moveTo(-100, baseY);
        
        // Create curved line for perspective effect
        for (let x = -100; x <= width + 100; x += 20) {
          const perspectiveFactor = 1 + (x / width) * 0.5;
          const adjustedY = perspectiveOriginY + (baseY - perspectiveOriginY) * perspectiveFactor;
          ctx.lineTo(x, adjustedY);
        }
        
        ctx.strokeStyle = `hsla(225, 100%, 50%, 0.06)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Animate light rays
      lightRays.current.forEach((ray, index) => {
        ray.progress += ray.speed;
        
        const rayLength = 150;
        
        if (ray.direction === 'horizontal') {
          const perspectiveFactor = 1 + (ray.y / height) * 0.5;
          const startX = ray.progress - rayLength;
          const endX = ray.progress;
          
          const gradient = ctx.createLinearGradient(startX, ray.y, endX, ray.y);
          gradient.addColorStop(0, `hsla(225, 100%, 60%, 0)`);
          gradient.addColorStop(0.5, `hsla(225, 100%, 70%, ${ray.opacity})`);
          gradient.addColorStop(1, `hsla(225, 100%, 60%, 0)`);
          
          ctx.beginPath();
          ctx.moveTo(startX, ray.y * perspectiveFactor);
          ctx.lineTo(endX, ray.y * perspectiveFactor);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.stroke();
          
          if (ray.progress > width + rayLength) {
            lightRays.current[index] = createRay();
            lightRays.current[index].progress = -rayLength;
          }
        } else {
          const perspectiveFactor = 1 + (ray.x / width) * 0.8;
          const startY = ray.progress - rayLength;
          const endY = ray.progress;
          
          const adjustedX = perspectiveOriginX + (ray.x - perspectiveOriginX) * perspectiveFactor;
          
          const gradient = ctx.createLinearGradient(adjustedX, startY, adjustedX, endY);
          gradient.addColorStop(0, `hsla(225, 100%, 60%, 0)`);
          gradient.addColorStop(0.5, `hsla(225, 100%, 70%, ${ray.opacity})`);
          gradient.addColorStop(1, `hsla(225, 100%, 60%, 0)`);
          
          ctx.beginPath();
          ctx.moveTo(adjustedX, startY);
          ctx.lineTo(adjustedX, endY);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.stroke();
          
          if (ray.progress > height + rayLength) {
            lightRays.current[index] = createRay();
            lightRays.current[index].progress = -rayLength;
          }
        }
      });

      ctx.restore();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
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

const Hero = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center overflow-hidden bg-background">
      <GridBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight animate-fade-up">
              <span className="text-foreground block">
                Improve Scalability by <span className="gradient-hero-text">30–50% through AI Infrastructure</span>
              </span>
            </h1>

            <p
              className="text-lg md:text-xl font-subheading text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join the top 5% of businesses gaining up to 3× more revenue through AI-powered systems and automations.
            </p>

            <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg px-12 py-6 h-auto"
                onClick={() => setIsCalendlyOpen(true)}
              >
                Request Free 30-min Consultation
              </Button>
            </div>
          </div>

          {/* Right Column - Workflow Animation */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <WorkflowAnimation />
          </div>
        </div>
      </div>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </section>
  );
};

export default Hero;
