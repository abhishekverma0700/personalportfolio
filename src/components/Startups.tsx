import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, Users, TrendingUp } from "lucide-react";

const startups = [
  {
    name: "TECHWITHMD",
    role: "CTO",
    period: "2024 - Present",
   description: "IT training and software development startup providing industry-focused courses and real-world project experience. Empowering students with hands-on skills in modern web and mobile technologies.",
achievements: [
  "Trained 100+ students across India",
  "Delivered 50+ successful web and mobile projects",
  "Partnered with reputed institutes for internship programs",
],

    icon: Rocket,
  },
 /* {
    name: "DataFlow Analytics",
    role: "Technical Lead",
    period: "2021 - 2023",
    description: "Real-time data analytics platform for e-commerce businesses. Provides actionable insights through AI-powered data processing and visualization.",
    achievements: [
      "Processed 10M+ transactions monthly",
      "85% customer retention rate",
      "Featured in TechCrunch",
    ],
    icon: TrendingUp,
  },
  {
    name: "DevTeam Connect",
    role: "Founder",
    period: "2020 - 2021",
    description: "Platform connecting skilled developers with innovative startups. Successfully facilitated 1000+ project collaborations.",
    achievements: [
      "1000+ successful project matches",
      "Developer network of 5000+",
      "Acquired by TechTalent Inc.",
    ],
    icon: Users,
  },*/
];

const Startups = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const dotPositions = [
    { left: '10%', top: '14%', size: 6, delay: '0s', color: 'rgba(255,255,255,0.06)' },
    { left: '80%', top: '10%', size: 8, delay: '1s', color: 'rgba(120,100,255,0.06)' },
    { left: '70%', top: '80%', size: 7, delay: '0.6s', color: 'rgba(56,189,248,0.05)' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = Math.min(28, Math.floor((canvas.clientWidth * canvas.clientHeight) / 20000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 0.7 + Math.random() * 1.3,
      });
    }

    const hiveCenters = [
      { x: width * 0.5, y: height * 0.35 },
      { x: width * 0.3, y: height * 0.6 },
      { x: width * 0.7, y: height * 0.6 },
    ];

    const pointer = { x: width / 2, y: height / 2, active: false };
    function onPointerMove(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) * devicePixelRatio;
      pointer.y = (e.clientY - rect.top) * devicePixelRatio;
      pointer.active = true;
    }
    function onPointerLeave() { pointer.active = false; }
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave);

    let raf = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;

        let nearest = hiveCenters[0];
        let nd = Infinity;
        for (const h of hiveCenters) {
          const dxh = h.x - p.x;
          const dyh = h.y - p.y;
          const dh = dxh * dxh + dyh * dyh;
          if (dh < nd) { nd = dh; nearest = h; }
        }
        p.vx += (nearest.x - p.x) * 0.00035;
        p.vy += (nearest.y - p.y) * 0.00035;

        if (pointer.active) {
          p.vx += (pointer.x - p.x) * 0.0006;
          p.vy += (pointer.y - p.y) * 0.0006;
        }

        p.vx *= 0.996; p.vy *= 0.996;
        p.x += p.vx * (1 + devicePixelRatio * 0.04);
        p.y += p.vy * (1 + devicePixelRatio * 0.04);

        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]; const b = particles[j];
          const dx = a.x - b.x; const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(200,220,255,${1 - dist / (90 * devicePixelRatio)})`;
            ctx.lineWidth = 0.25; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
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
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section id="startups" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-25" aria-hidden />

      {/* decorative blob */}
      <div className="absolute left-6 top-8 w-64 h-64 opacity-24 animate-blob pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="s1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(120,100,255,0.22)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.16)" />
            </linearGradient>
          </defs>
          <path fill="url(#s1)" d="M43.6,-68.6C56.3,-61.2,68.8,-55.2,74.8,-44.8C80.9,-34.4,80.6,-19.7,77.1,-6.3C73.6,7.1,66.9,19.9,61.4,33.4C55.9,46.9,51.7,61.2,40.7,69.1C29.8,77,12,78.4,-3.3,82.1C-18.6,85.8,-34.2,91.9,-47.8,87.2C-61.4,82.4,-73,66.9,-77.4,50.8C-81.8,34.8,-79.9,18.3,-78.2,2.6C-76.4,-13.1,-74.8,-28.8,-66.2,-40.1C-57.6,-51.4,-41.9,-58.4,-26.1,-63.7C-10.3,-69,5.6,-72.6,19.5,-70.9C33.5,-69.1,46.7,-62.4,43.6,-68.6Z" transform="translate(100 100)"/>
        </svg>
      </div>

      {dotPositions.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-float pointer-events-none"
          style={{ left: d.left, top: d.top, width: d.size, height: d.size, background: d.color, animationDelay: d.delay }}
          aria-hidden
        />
      ))}

      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Startup Ventures
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Building innovative solutions and driving entrepreneurial success in the tech industry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {startups.map((startup, index) => {
            const Icon = startup.icon;
            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`transition-all duration-700 animate-fade-in-up group perspective-1000 transform-style-preserve-3d ${
                  visibleCards.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:rotate-y-12 hover:rotate-x-6 transform-gpu cursor-pointer bg-card/8 backdrop-blur-sm border border-white/6 hover:border-accent/50">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-white/90 transition-colors group-hover:text-accent">{startup.name}</CardTitle>
                        <CardDescription className="text-sm font-medium text-white/70">
                          {startup.role}
                        </CardDescription>
                      </div>
                    </div>
                    <p className="text-sm text-white/70">{startup.period}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/80 mb-4 leading-relaxed">
                      {startup.description}
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-white/80 mb-2">
                        Key Achievements:
                      </p>
                      <ul className="space-y-1">
                        {startup.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="text-sm text-white/80 flex items-start"
                          >
                            <span className="text-accent mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Startups;
