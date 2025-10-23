import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Typing headline effect
  useEffect(() => {
    const phrases = ["IT Engineer", "Full Stack Developer", "Cloud Enthusiast"];
    let phraseIndex = 0;
    let charIndex = 0;
    let forward = true;
    const interval = setInterval(() => {
      const current = phrases[phraseIndex];
      if (forward) {
        charIndex++;
        setTyped(current.slice(0, charIndex));
        if (charIndex === current.length) {
          forward = false;
        }
      } else {
        charIndex--;
        setTyped(current.slice(0, charIndex));
        if (charIndex === 0) {
          forward = true;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
    }, 90);

    return () => clearInterval(interval);
  }, []);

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
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              <span className="inline-block animate-fade-in">Abhishek</span>{" "}
              <span className="inline-block animate-fade-in text-accent" style={{ animationDelay: "0.2s" }}>
                Verma
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <span className="mr-3">{typed}</span>
              <span className="typing-cursor" aria-hidden>
                |
              </span>
            </p>

            <p className="text-base md:text-lg text-white/80 max-w-3xl mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              I am a skilled IT engineer with a strong foundation in a diverse set of technologies and concepts, 
              enabling me to build robust, scalable, and efficient solutions. My expertise spans multiple domains, 
              including web development, programming, databases, data analytics, object-oriented programming (OOP), 
              and cloud computing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start animate-scale-in" style={{ animationDelay: "0.8s" }}>
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="btn-work text-white font-semibold px-8 py-6 text-lg rounded-xl shadow-lg transition-all"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("experience")}
                className="btn-experience text-white font-semibold px-8 py-6 text-lg rounded-xl transition-all"
              >
                My Experience
              </Button>
            </div>
          </div>

          {/* right-side portrait like the reference screenshot */}
          <div className="col-span-5 hidden lg:flex items-center justify-end">
            <div className="relative w-74 h-74 lg:w-85 lg:h-85 rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-xl">
              <img src="/assets/PROFILE-removebg-preview.png" alt="Abhishek Verma" className="w-full h-full object-cover" />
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
