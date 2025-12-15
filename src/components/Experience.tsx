import { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const experiences = [
 /* {
    title: "Senior Full Stack Developer",
    company: "Tech Solutions Inc.",
    period: "2022 - Present",
    description: "Leading development of cloud-native applications using React, Node.js, and AWS. Mentoring junior developers and establishing best practices.",
    skills: ["React", "Node.js", "AWS", "TypeScript", "PostgreSQL"],
  },*/
  {
    title: "Software Engineer",
    company: "BRIXO SOLUTIONS PVT. LTD.",
    period: "2025 - present",
   description: "Developed and maintained cross-platform mobile applications using React Native. Integrated RESTful APIs, optimized performance, and implemented modern UI/UX designs for enhanced user experience.",
   skills: ["React Native", "JavaScript", "TypeScript", "Redux", "REST API", "Firebase"]
  },
  {
    title: "Junior Developer",
    company: "Nibble Computer Society",
    period: "2022 - 2025",
    description: "Built responsive web interfaces and RESTful APIs. Collaborated with cross-functional teams in an agile environment.",
    skills: ["HTML/CSS", "JavaScript", "MySQL", "Git", "Agile"],
  },
];

const Experience = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const { ref: sectionRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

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

  // lightweight particle canvas for subtle background motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // respect reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = Math.min(30, Math.floor((canvas.clientWidth * canvas.clientHeight) / 20000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 0.8 + Math.random() * 1.6,
      });
    }

    let raf = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      // light connecting lines for nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(173,216,230,${1 - dist / (120 * devicePixelRatio)})`;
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

  return (
    <section id="experience" className="py-20 bg-background relative overflow-hidden">
      {/* Animated gradient background like Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A journey of growth, learning, and innovation across various tech domains
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 rounded-full" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`relative mb-12 transition-all duration-700 ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-x-0"
                  : index % 2 === 0
                  ? "opacity-0 -translate-x-10"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className={`flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="flex-1" />
                
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transform -translate-x-1/2 border-4 border-black shadow-lg animate-glow" />
                
                <div className="flex-1 pl-16 md:pl-0 relative perspective-1000 transform-style-preserve-3d">
                  {/* decorative floating accents next to each card */}
                  <span className="absolute -left-6 top-6 w-2 h-2 bg-accent rounded-full animate-float opacity-90" />
                  <span className="absolute -left-10 top-16 w-2 h-2 bg-accent rounded-full animate-float opacity-80" style={{ animationDelay: '0.6s' }} />
                  <Card className={`bg-slate-900/50 backdrop-blur-sm border border-slate-700 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:rotate-y-12 hover:rotate-x-6 transform-gpu animate-fade-in-up ${index % 2 === 0 ? "md:mr-12" : "md:ml-12"}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl font-bold text-white">{exp.title}</CardTitle>
                          <CardDescription className="text-base font-medium mt-1 text-white/80">{exp.company}</CardDescription>
                        </div>
                        <Briefcase className="text-accent" size={24} />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/80 mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* decorative blob */}
      <svg className="absolute -right-28 top-8 w-56 h-56 opacity-20 animate-blob" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="expG1" x1="0%" x2="100%">
            <stop offset="0%" stopColor="rgba(60,180,200,0.9)" />
            <stop offset="100%" stopColor="rgba(120,100,255,0.8)" />
          </linearGradient>
        </defs>
        <path fill="url(#expG1)" d="M43.7,-47.7C58.8,-35.7,74.3,-27.6,78.6,-14.8C82.9,-2.1,76,15,64.8,27.6C53.6,40.2,38.1,48.3,22.4,54.6C6.7,60.9,-9.1,65.3,-23.8,61.9C-38.5,58.6,-52.1,47.5,-61.6,33.6C-71.1,19.6,-76.4,2.8,-72.8,-12.9C-69.2,-28.6,-56.7,-42.3,-41.1,-53.3C-25.5,-64.3,-12.8,-72.5,0.1,-72.7C13,-72.8,26,-64.5,43.7,-47.7Z" transform="translate(100 100)" />
      </svg>
    </section>
  );
};

export default Experience;
