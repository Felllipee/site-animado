'use client';

import { useEffect, useRef } from 'react';

export default function SeasonalEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Obtém o mês e o dia atual
    const date = new Date();
    const month = date.getMonth(); // 0 = Jan, 11 = Dec
    const day = date.getDate();

    let season = '';
    
    // Calendário exato das estações no Brasil (Hemisfério Sul)
    // Verão: 21 de Dezembro a 20 de Março
    // Outono: 20 de Março a 21 de Junho
    // Inverno: 21 de Junho a 22 de Setembro
    // Primavera: 22 de Setembro a 21 de Dezembro
    
    if ((month === 11 && day >= 21) || month === 0 || month === 1 || (month === 2 && day < 20)) {
      season = 'summer'; // Verão
    } else if ((month === 2 && day >= 20) || month === 3 || month === 4 || (month === 5 && day < 21)) {
      season = 'autumn'; // Outono
    } else if ((month === 5 && day >= 21) || month === 6 || month === 7 || (month === 8 && day < 22)) {
      season = 'winter'; // Inverno
    } else {
      season = 'spring'; // Primavera
    }

    let particlesArray: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      angle: number;
      spin: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.angle = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 2;
        this.opacity = Math.random() * 0.4 + 0.1; // Bem sutil (0.1 a 0.5)

        if (season === 'winter') {
          // Neve
          this.size = Math.random() * 3 + 1;
          this.speedX = Math.random() * 1 - 0.5;
          this.speedY = Math.random() * 1 + 0.5; // Cai lentamente
          this.color = '255, 255, 255';
        } else if (season === 'autumn') {
          // Folhas caindo
          this.size = Math.random() * 5 + 2;
          this.speedX = Math.random() * 2 - 1;
          this.speedY = Math.random() * 1.5 + 0.5;
          const colors = ['220, 110, 40', '180, 70, 20', '240, 160, 50']; // Tons de laranja/marrom
          this.color = colors[Math.floor(Math.random() * colors.length)];
        } else if (season === 'summer') {
          // Fumaça / Ondas de calor subindo
          this.size = Math.random() * 4 + 1;
          this.speedX = Math.random() * 1 - 0.5;
          this.speedY = Math.random() * -1 - 0.5; // Sobe
          this.color = '255, 200, 100'; // Tom quente de poeira
        } else {
          // Primavera: Pétalas / Pólen
          this.size = Math.random() * 4 + 2;
          this.speedX = Math.random() * 2 - 1;
          this.speedY = Math.random() * 1 + 0.5;
          const colors = ['255, 180, 200', '200, 255, 180']; // Rosa claro e verde claro
          this.color = colors[Math.floor(Math.random() * colors.length)];
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.angle += this.spin;

        // Reposiciona a partícula de forma fluida se sair da tela
        if (this.speedY > 0 && this.y > canvas!.height + 10) {
          this.y = -10;
          this.x = Math.random() * canvas!.width;
        } else if (this.speedY < 0 && this.y < -10) {
          this.y = canvas!.height + 10;
          this.x = Math.random() * canvas!.width;
        }

        if (this.x > canvas!.width + 10) this.x = -10;
        if (this.x < -10) this.x = canvas!.width + 10;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.angle * Math.PI) / 180);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;

        if (season === 'autumn' || season === 'spring') {
          // Desenha formato oval para folhas/pétalas
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Desenha círculos para neve ou fumaça
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    const init = () => {
      particlesArray = [];
      const numberOfParticles = window.innerWidth < 768 ? 20 : 40; // Menos partículas = mais sutil e performático
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw(ctx);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}
