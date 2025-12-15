import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText } from "lucide-react";
import { useEffect, useRef } from "react";

const researchItems = [
 /* {
    id: "1",
    title: "Scalable Microservices Architecture with Kubernetes",
    year: "2023",
    abstract: "An in-depth study on designing and implementing scalable microservices architecture using Kubernetes orchestration. The research explores best practices for service discovery, load balancing, and auto-scaling in cloud-native environments.",
    keywords: ["Microservices", "Kubernetes", "Cloud Native", "Scalability"],
  },*/
  {
    id: "2",
    title: "Machine Learning for Predictive Analytics in E-commerce",
    year: "2023",
    abstract: "Investigation into applying machine learning algorithms for customer behavior prediction and personalized recommendations in e-commerce platforms. Comparative analysis of various ML models and their effectiveness.",
    keywords: ["Machine Learning", "E-commerce", "Predictive Analytics", "AI"],
  },
 /* {
    id: "3",
    title: "Optimizing Database Performance in High-Traffic Applications",
    year: "2022",
    abstract: "Comprehensive research on database optimization techniques including indexing strategies, query optimization, and caching mechanisms for applications handling millions of concurrent users.",
    keywords: ["Database", "Performance", "Optimization", "Scalability"],
  },*/
  {
    id: "4",
    title: "Blockchain Integration for Secure Digital Transactions",
    year: "2024",
    abstract: "Exploring the implementation of blockchain technology to enhance security and transparency in digital transaction systems. Focus on smart contracts and decentralized applications.",
    keywords: ["Blockchain", "Security", "Smart Contracts", "Decentralization"],
  },
];

const Research = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // decorative floating dots (absolute positioned)
  const dotPositions = [
    { left: '8%', top: '18%', size: 6, delay: '0s', color: 'rgba(255,255,255,0.06)' },
    { left: '22%', top: '6%', size: 8, delay: '1.2s', color: 'rgba(120,100,255,0.06)' },
    { left: '78%', top: '12%', size: 7, delay: '0.6s', color: 'rgba(56,189,248,0.06)' },
    { left: '68%', top: '78%', size: 10, delay: '2s', color: 'rgba(255,255,255,0.04)' },
    { left: '44%', top: '86%', size: 6, delay: '1s', color: 'rgba(120,100,255,0.05)' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.clientWidth * devicePixelRatio);
    let height = (canvas.height = canvas.clientHeight * devicePixelRatio);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = Math.min(36, Math.floor((canvas.clientWidth * canvas.clientHeight) / 18000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 0.8 + Math.random() * 1.6,
      });
    }

    const hiveCenters = [
      { x: width * 0.5, y: height * 0.35 },
      { x: width * 0.3, y: height * 0.6 },
      { x: width * 0.7, y: height * 0.6 },
    ];

    // pointer influence for subtle parallax (lightweight)
    const mouse = { x: width / 2, y: height / 2, active: false };
    function onPointerMove(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * devicePixelRatio;
      mouse.y = (e.clientY - rect.top) * devicePixelRatio;
      mouse.active = true;
    }
    function onPointerLeave() {
      mouse.active = false;
    }
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave);

    let raf = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * 0.03;
        p.vy += (Math.random() - 0.5) * 0.03;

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
        p.vx += (nearest.x - p.x) * 0.00035;
        p.vy += (nearest.y - p.y) * 0.00035;

        // subtle attraction to pointer when active
        if (mouse.active) {
          p.vx += (mouse.x - p.x) * 0.00055;
          p.vy += (mouse.y - p.y) * 0.00055;
        }

        p.vx *= 0.996;
        p.vy *= 0.996;

        p.x += p.vx * (1 + devicePixelRatio * 0.05);
        p.y += p.vy * (1 + devicePixelRatio * 0.05);

        if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(173,216,230,${1 - dist / (100 * devicePixelRatio)})`;
            ctx.lineWidth = 0.3;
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
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section id="research" className="py-20 bg-background relative overflow-hidden">
      {/* animated gradient + overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden />

      {/* decorative SVG blob */}
      <div className="absolute -right-24 top-6 w-72 h-72 opacity-30 animate-blob pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(120,100,255,0.25)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.18)" />
            </linearGradient>
          </defs>
          <path fill="url(#g1)" d="M43.6,-68.6C56.3,-61.2,68.8,-55.2,74.8,-44.8C80.9,-34.4,80.6,-19.7,77.1,-6.3C73.6,7.1,66.9,19.9,61.4,33.4C55.9,46.9,51.7,61.2,40.7,69.1C29.8,77,12,78.4,-3.3,82.1C-18.6,85.8,-34.2,91.9,-47.8,87.2C-61.4,82.4,-73,66.9,-77.4,50.8C-81.8,34.8,-79.9,18.3,-78.2,2.6C-76.4,-13.1,-74.8,-28.8,-66.2,-40.1C-57.6,-51.4,-41.9,-58.4,-26.1,-63.7C-10.3,-69,5.6,-72.6,19.5,-70.9C33.5,-69.1,46.7,-62.4,43.6,-68.6Z" transform="translate(100 100)"/>
        </svg>
      </div>

      {/* floating decorative dots */}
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
            Research & Publications
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Exploring cutting-edge technologies and contributing to the advancement of computer science
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4 perspective-1000 transform-style-preserve-3d">
            {researchItems.map((item, index) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-lg px-6 hover:border-accent/50 transition-all duration-300 hover:rotate-y-12 hover:rotate-x-6 transform-gpu bg-card/8 backdrop-blur-sm border border-white/6"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-start gap-4 text-left">
                    <div className="p-2 bg-accent/10 rounded-lg mt-1">
                      <FileText className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/70">{item.year}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 pb-6">
                  <div className="pl-14">
                    <p className="text-white/80 mb-4 leading-relaxed">
                      {item.abstract}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-white/80 mb-2">
                        Keywords:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.keywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="px-3 py-1 bg-white/6 text-white/80 rounded-full text-sm"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Research;
