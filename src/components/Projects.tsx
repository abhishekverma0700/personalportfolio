import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Amal Bioceuticals",
    category: "Full Stack",
    description: "Modern e-commerce solution with real-time inventory management",
    longDescription: "A comprehensive e-commerce platform built with React, Node.js, and MongoDB. Features include real-time inventory tracking, secure payment integration, advanced search functionality, and responsive design for optimal mobile experience.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
    liveUrl: "https://amalabioceuticals.in/",
    githubUrl: "https://github.com/abhishekverma0700/amalaupdated",
  },
 /* {
    id: 5,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Interactive dashboard for business intelligence and reporting",
    longDescription: "Real-time analytics dashboard providing comprehensive business insights through interactive visualizations. Built with React and D3.js, featuring custom charts, data filtering, and export capabilities.",
    technologies: ["React", "D3.js", "PostgreSQL", "Python", "FastAPI"],
    liveUrl: "#",
    githubUrl: "#",
  },*/
  {
    id: 3,
    title: "Task Management App",
    category: "Productivity",
    description: "Collaborative task management with real-time sync",
    longDescription: "A powerful task management application with real-time collaboration features. Supports team workspaces, priority management, deadline tracking, and integrations with popular productivity tools.",
    technologies: ["Vue.js", "Firebase", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "AI Chatbot Assistant",
    category: "AI/ML",
    description: "Intelligent chatbot powered by natural language processing",
    longDescription: "An AI-powered chatbot assistant that provides intelligent responses using advanced NLP. Integrated with multiple platforms and capable of learning from interactions to improve response accuracy.",
    technologies: ["Python", "TensorFlow", "FastAPI", "Redis", "Docker"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Journey Junction",
    category: "Full Stack",
    description: "Feature-rich social networking application",
    longDescription: "A modern travel social networking app that allows users to share their travel experiences, connect with fellow travelers, and discover new destinations. Built with Next.js and GraphQL, featuring real-time chat, photo sharing, and personalized recommendations.",
    technologies: ["Next.js", "GraphQL", "PostgreSQL", "Redis", "AWS S3"],
    liveUrl: "https://journey0700.netlify.app/",
    githubUrl: "https://github.com/abhishekverma0700/jOURNEY-JUNCTION",
  },
 /* {
    id: 6,
    title: "DevOps Pipeline Manager",
    category: "DevOps",
    description: "Automated CI/CD pipeline management system",
    longDescription: "Comprehensive DevOps tool for managing continuous integration and deployment pipelines. Features automated testing, deployment monitoring, and rollback capabilities.",
    technologies: ["Go", "Kubernetes", "Docker", "Jenkins", "Terraform"],
    liveUrl: "#",
    githubUrl: "#",
  },*/
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // subtle decorative dots
  const dotPositions = [
    { left: '6%', top: '12%', size: 6, delay: '0s', color: 'rgba(255,255,255,0.05)' },
    { left: '86%', top: '8%', size: 8, delay: '0.8s', color: 'rgba(120,100,255,0.05)' },
    { left: '72%', top: '76%', size: 7, delay: '1.4s', color: 'rgba(56,189,248,0.04)' },
    { left: '28%', top: '82%', size: 9, delay: '2s', color: 'rgba(255,255,255,0.03)' },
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
      { threshold: 0.1 }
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
    const count = Math.min(40, Math.floor((canvas.clientWidth * canvas.clientHeight) / 16000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 0.6 + Math.random() * 1.8,
      });
    }

    const hiveCenters = [
      { x: width * 0.5, y: height * 0.4 },
      { x: width * 0.25, y: height * 0.65 },
      { x: width * 0.75, y: height * 0.65 },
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

        // bias to hive centers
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

        p.vx *= 0.995; p.vy *= 0.995;
        p.x += p.vx * (1 + devicePixelRatio * 0.04);
        p.y += p.vy * (1 + devicePixelRatio * 0.04);

        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      // subtle lines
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
    <section id="projects" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden />

      {/* SVG blob */}
      <div className="absolute -left-20 bottom-6 w-64 h-64 opacity-25 animate-blob pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="pg1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(120,100,255,0.22)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.16)" />
            </linearGradient>
          </defs>
          <path fill="url(#pg1)" d="M43.6,-68.6C56.3,-61.2,68.8,-55.2,74.8,-44.8C80.9,-34.4,80.6,-19.7,77.1,-6.3C73.6,7.1,66.9,19.9,61.4,33.4C55.9,46.9,51.7,61.2,40.7,69.1C29.8,77,12,78.4,-3.3,82.1C-18.6,85.8,-34.2,91.9,-47.8,87.2C-61.4,82.4,-73,66.9,-77.4,50.8C-81.8,34.8,-79.9,18.3,-78.2,2.6C-76.4,-13.1,-74.8,-28.8,-66.2,-40.1C-57.6,-51.4,-41.9,-58.4,-26.1,-63.7C-10.3,-69,5.6,-72.6,19.5,-70.9C33.5,-69.1,46.7,-62.4,43.6,-68.6Z" transform="translate(100 100)"/>
        </svg>
      </div>

      {/* floating dots */}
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
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of innovative solutions and technical excellence across various domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`transition-all duration-700 animate-fade-in-up group perspective-1000 transform-style-preserve-3d ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card
                className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:rotate-y-12 hover:rotate-x-6 transform-gpu cursor-pointer bg-card/8 backdrop-blur-sm border border-white/6 hover:border-accent/50"
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                    <ExternalLink className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-xl text-white/90 transition-colors group-hover:text-accent">{project.title}</CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted text-foreground rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                  {selectedProject?.category}
                </span>
              </div>
              <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
              <DialogDescription className="text-base pt-4">
                {selectedProject?.longDescription}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject?.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button className="flex-1 bg-accent hover:bg-accent/90" asChild>
                  <a href={selectedProject?.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Live
                  </a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <a href={selectedProject?.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View Code
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
