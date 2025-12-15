import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Simple particle network canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const count = Math.min(90, Math.floor((canvas.clientWidth * canvas.clientHeight) / 7000));
    // hive centers (bias particles to cluster near these points)
    const hiveCenters = [
      { x: width * 0.5, y: height * 0.45 },
      { x: width * 0.35, y: height * 0.6 },
      { x: width * 0.65, y: height * 0.6 },
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    let raf = 0;
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(255,255,255,0.06)`;
      for (const p of particles) {
        // small random motion
        p.vx += (Math.random() - 0.5) * 0.04;
        p.vy += (Math.random() - 0.5) * 0.04;

        // attract to nearest hive center slightly
        let nearest = hiveCenters[0];
        let nd = Infinity;
        for (const h of hiveCenters) {
          const dxh = h.x - p.x;
          const dyh = h.y - p.y;
          const dh = dxh * dxh + dyh * dyh;
          if (dh < nd) {
            nd = dh;
            nearest = h;
          }
        }
        const ax = (nearest.x - p.x) * 0.0006;
        const ay = (nearest.y - p.y) * 0.0006;
        p.vx += ax;
        p.vy += ay;

        // damping
        p.vx *= 0.995;
        p.vy *= 0.995;

        p.x += p.vx * (1 + devicePixelRatio * 0.1);
        p.y += p.vy * (1 + devicePixelRatio * 0.1);

        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      // connect
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(173, 216, 230, ${1 - dist / (100 * devicePixelRatio)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    draw();

    function onResize() {
      width = (canvas.width = canvas.clientWidth * devicePixelRatio);
      height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      
      {/* Canvas particle network (AI nodes + hive swarm overlay) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-50"
        aria-hidden
      />

      {/* Animated gradient orbs following mouse */}
      <motion.div
        className="absolute w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-full blur-xl"
        animate={{
          x: mousePosition.x * 0.02,
          y: mousePosition.y * 0.02,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"
        animate={{
          x: mousePosition.x * -0.01,
          y: mousePosition.y * -0.01,
        }}
        transition={{ type: "spring", stiffness: 30, damping: 15 }}
      />

      {/* Floating accent dots */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-accent rounded-full animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div className={`relative z-10 px-6 w-full transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="col-span-7 text-left">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              <span className="inline-block animate-fade-in">Abhishek</span>{" "}
              <span className="inline-block animate-fade-in text-accent" style={{ animationDelay: "0.2s" }}>
                ABHISHEK
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              Full Stack Developer 
            </p>

            <p className="text-base md:text-lg text-white/80 max-w-3xl mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              Crafting immersive digital experiences with cutting-edge web technologies and 3D design. Specializing in modern React applications, interactive animations, and scalable backend solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start animate-scale-in" style={{ animationDelay: "0.8s" }}>
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold px-8 py-6 text-lg rounded-xl shadow-lg transition-all hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("experience")}
                className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-semibold px-8 py-6 text-lg rounded-xl transition-all hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
              >
                My Experience
              </Button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-6 mt-8 animate-fade-in-up" style={{ animationDelay: "1s" }}>
              <motion.a
                href="https://github.com/abhishekverma0700"
                className="w-12 h-12 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-slate-700 hover:border-cyan-400 transition-all"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                aria-label="GitHub"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                className="w-12 h-12 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-slate-700 hover:border-purple-500 transition-all"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.a>
              <motion.a
                href="mailto:abhishekverma0700@gmail.com"
                className="w-12 h-12 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-slate-700 hover:border-pink-500 transition-all"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                aria-label="Email"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.a>
            </div>
          </div>

          {/* right-side portrait like the reference screenshot */}
          <div className="col-span-5 hidden lg:flex items-center justify-end">
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-tr-3xl rounded-bl-3xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative w-74 h-74 lg:w-85 lg:h-85 rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-xl hover:rotate-y-12 hover:rotate-x-6 transform-gpu transition-transform duration-300 bg-white p-1">
                {/* Profile image removed per request; keep a neutral visual block to preserve layout */}
                <div className="w-full h-full rounded-tr-2xl rounded-bl-2xl bg-gradient-to-br from-slate-800/60 to-slate-700/40 flex items-center justify-center">
                  <span className="sr-only">Profile image removed</span>
                </div>
                <span className="absolute inset-0 profile-glow" aria-hidden />
                <div className="absolute right-6 top-6 space-y-2">
                  <span className="w-2 h-2 bg-accent rounded-full animate-float" />
                  <span className="w-2 h-2 bg-accent rounded-full animate-float" style={{ animationDelay: '0.6s' }} />
                  <span className="w-2 h-2 bg-accent rounded-full animate-float" style={{ animationDelay: '1.2s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6 text-cyan-400" />
      </motion.div>

      {/* Moving blobs for subtle AI organic feel */}
      <svg className="absolute -left-20 top-10 w-72 h-72 opacity-30 animate-blob" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%">
            <stop offset="0%" stopColor="rgba(60,180,200,0.9)" />
            <stop offset="100%" stopColor="rgba(120,100,255,0.8)" />
          </linearGradient>
        </defs>
        <path fill="url(#g1)" d="M43.7,-47.7C58.8,-35.7,74.3,-27.6,78.6,-14.8C82.9,-2.1,76,15,64.8,27.6C53.6,40.2,38.1,48.3,22.4,54.6C6.7,60.9,-9.1,65.3,-23.8,61.9C-38.5,58.6,-52.1,47.5,-61.6,33.6C-71.1,19.6,-76.4,2.8,-72.8,-12.9C-69.2,-28.6,-56.7,-42.3,-41.1,-53.3C-25.5,-64.3,-12.8,-72.5,0.1,-72.7C13,-72.8,26,-64.5,43.7,-47.7Z" transform="translate(100 100)" />
      </svg>
    </section>
  );
};

export default Hero;
