import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const certificates = [
  {
    title: "PYTHON WITH DJANGO",
    issuer: "LOGIC PRO INFOSYSTEMS PVT. LTD.",
    date: "2022",
    description: "Learned to build dynamic and scalable web applications using Python and Django. Gained hands-on experience in backend development, RESTful API creation, database management, and authentication systems.",
  },
  {
    title: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2023",
    description: "Expertise in developing applications on Google Cloud Platform",
  },
  {
    title: "Microsoft Azure Administrator",
    issuer: "Microsoft",
    date: "2022",
    description: "Certification in Azure infrastructure and services management",
  },
 {
  title: "Database Management with MySQL",
  issuer: "Great Learning",
  date: "2023",
  description: "Gained practical knowledge in designing, querying, and managing relational databases using MySQL.",
},
  {
    title: "Full Stack Web Development",
    issuer: "Digipodum Technologies",
    date: "2025",
    description: "Comprehensive training in modern web development technologies",
  },
];

const Certificates = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // lightweight particle canvas for certificates section (respect reduced motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = Math.min(24, Math.floor((canvas.clientWidth * canvas.clientHeight) / 24000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 0.8 + Math.random() * 1.4,
      });
    }

    // hive-like behavior: define light centers to bias particles
    const hiveCenters = [
      { x: width * 0.5, y: height * 0.35 },
      { x: width * 0.35, y: height * 0.6 },
      { x: width * 0.65, y: height * 0.6 },
    ];

    let raf = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      for (const p of particles) {
        // small random drift
        p.vx += (Math.random() - 0.5) * 0.03;
        p.vy += (Math.random() - 0.5) * 0.03;

        // attract slightly toward nearest hive center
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
        const ax = (nearest.x - p.x) * 0.0005;
        const ay = (nearest.y - p.y) * 0.0005;
        p.vx += ax;
        p.vy += ay;

        // damping
        p.vx *= 0.995;
        p.vy *= 0.995;

        p.x += p.vx * (1 + devicePixelRatio * 0.05);
        p.y += p.vy * (1 + devicePixelRatio * 0.05);

        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      // light connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(173,216,230,${1 - dist / (100 * devicePixelRatio)})`;
            ctx.lineWidth = 0.4;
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
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  return (
    <section id="certificates" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Animated gradient background like Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Certificates & Training
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Continuous learning and professional development across various technologies
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden rounded-2xl perspective-1000 transform-style-preserve-3d">
            <div className="absolute -left-6 top-6 w-2 h-2 bg-accent rounded-full animate-float opacity-90" />
            <div className="absolute -left-10 top-20 w-2 h-2 bg-accent rounded-full animate-float opacity-80" style={{ animationDelay: '0.6s' }} />
            <Card className="bg-card/8 backdrop-blur-sm border border-white/6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:rotate-y-12 hover:rotate-x-6 transform-gpu">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Award className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {certificates[currentIndex].title}
                    </h3>
                    <p className="text-lg text-white/80 font-medium">
                      {certificates[currentIndex].issuer}
                    </p>
                    <p className="text-sm text-white/70 mt-1">
                      Issued: {certificates[currentIndex].date}
                    </p>
                  </div>
                </div>
                <p className="text-white/80 text-lg leading-relaxed">
                  {certificates[currentIndex].description}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full border-accent/30 hover:bg-accent/10 hover:border-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {certificates.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-accent w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to certificate ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full border-accent/30 hover:bg-accent/10 hover:border-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      {/* decorative blob */}
      <svg className="absolute -left-28 bottom-4 w-56 h-56 opacity-20 animate-blob" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="certG1" x1="0%" x2="100%">
            <stop offset="0%" stopColor="rgba(60,180,200,0.9)" />
            <stop offset="100%" stopColor="rgba(120,100,255,0.8)" />
          </linearGradient>
        </defs>
        <path fill="url(#certG1)" d="M43.7,-47.7C58.8,-35.7,74.3,-27.6,78.6,-14.8C82.9,-2.1,76,15,64.8,27.6C53.6,40.2,38.1,48.3,22.4,54.6C6.7,60.9,-9.1,65.3,-23.8,61.9C-38.5,58.6,-52.1,47.5,-61.6,33.6C-71.1,19.6,-76.4,2.8,-72.8,-12.9C-69.2,-28.6,-56.7,-42.3,-41.1,-53.3C-25.5,-64.3,-12.8,-72.5,0.1,-72.7C13,-72.8,26,-64.5,43.7,-47.7Z" transform="translate(100 100)" />
      </svg>
    </section>
  );
};

export default Certificates;
