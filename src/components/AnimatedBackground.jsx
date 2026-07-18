import React, { useEffect, useRef } from 'react';
import { useTheme } from '../hooks/ThemeContext';

const AnimatedBackground = () => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 45;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        // Particle opacity
        this.opacity = Math.random() * 0.5 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen edges
        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
        
        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Color based on theme
        if (theme === 'dark') {
          ctx.fillStyle = `rgba(165, 180, 252, ${this.opacity})`; // Indigo-300 style
        } else {
          ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity * 0.7})`; // Indigo-500 style
        }
        
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw lines between nearby particles
      const maxDistance = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const alpha = (1 - distance / maxDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            
            if (theme === 'dark') {
              ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`; // Indigo-500
            } else {
              ctx.strokeStyle = `rgba(99, 102, 241, ${alpha * 0.8})`;
            }
            
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none transition-colors duration-500 bg-light-bg dark:bg-dark-bg">
      {/* Canvas for fine-particle network grid */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60 dark:opacity-70" />

      {/* Floating Glowing Blobs */}
      <div className="absolute inset-0 w-full h-full overflow-hidden opacity-30 dark:opacity-40 blur-[80px] md:blur-[130px]">
        {/* Blob 1: Purple-ish Primary Blob */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-indigo-500/30 dark:bg-indigo-600/25 animate-blob" />
        
        {/* Blob 2: Cyan Accent Blob */}
        <div className="absolute top-1/2 right-1/4 w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full bg-cyan-400/20 dark:bg-cyan-500/20 animate-blob [animation-delay:2s]" />
        
        {/* Blob 3: Purple Accent Blob */}
        <div className="absolute bottom-1/4 left-1/3 w-[280px] h-[280px] md:w-[480px] md:h-[480px] rounded-full bg-purple-500/20 dark:bg-purple-600/20 animate-blob [animation-delay:4s]" />

        {/* Blob 4: Soft White/Indigo Glow Blob */}
        <div className="absolute top-10 right-10 w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full bg-violet-400/10 dark:bg-indigo-300/10 animate-blob [animation-delay:6s]" />
      </div>

      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #6366f1 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
