import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable Microservices with Kubernetes",
    excerpt: "Learn how to design and deploy microservices architecture that scales effortlessly using Kubernetes orchestration.",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "DevOps",
  },
  {
    id: 2,
    title: "Modern React Patterns for 2024",
    excerpt: "Explore the latest React patterns and best practices including Server Components, Suspense, and advanced hooks usage.",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Frontend",
  },
  {
    id: 3,
    title: "Optimizing Database Performance at Scale",
    excerpt: "Deep dive into database optimization techniques, indexing strategies, and query performance tuning for high-traffic applications.",
    date: "March 5, 2024",
    readTime: "10 min read",
    category: "Backend",
  },
  {
    id: 4,
    title: "Cloud Security Best Practices",
    excerpt: "Essential security practices for protecting your cloud infrastructure and data in AWS, Azure, and Google Cloud.",
    date: "February 28, 2024",
    readTime: "7 min read",
    category: "Security",
  },
  {
    id: 5,
    title: "AI Integration in Web Applications",
    excerpt: "Practical guide to integrating AI and machine learning capabilities into modern web applications.",
    date: "February 20, 2024",
    readTime: "9 min read",
    category: "AI/ML",
  },
];

const Blog = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const dotPositions = [
    { left: '6%', top: '10%', size: 6, delay: '0s', color: 'rgba(255,255,255,0.05)' },
    { left: '86%', top: '14%', size: 8, delay: '0.8s', color: 'rgba(120,100,255,0.05)' },
    { left: '72%', top: '70%', size: 7, delay: '1.4s', color: 'rgba(56,189,248,0.04)' },
  ];

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    ref?.addEventListener("scroll", checkScroll);
    return () => ref?.removeEventListener("scroll", checkScroll);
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
        r: 0.7 + Math.random() * 1.2,
      });
    }

    const hiveCenters = [
      { x: width * 0.5, y: height * 0.4 },
      { x: width * 0.3, y: height * 0.65 },
      { x: width * 0.7, y: height * 0.65 },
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

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const newPosition =
        scrollRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="blog" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-from))] via-[hsl(var(--hero-gradient-to))] to-[hsl(var(--hero-gradient-from))] bg-[length:200%_200%] animate-gradient-shift" />
      <div className="hero-bg-overlay" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-25" aria-hidden />

      {/* decorative svg blob */}
      <div className="absolute right-8 bottom-10 w-56 h-56 opacity-24 animate-blob pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="b1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(120,100,255,0.22)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.16)" />
            </linearGradient>
          </defs>
          <path fill="url(#b1)" d="M43.6,-68.6C56.3,-61.2,68.8,-55.2,74.8,-44.8C80.9,-34.4,80.6,-19.7,77.1,-6.3C73.6,7.1,66.9,19.9,61.4,33.4C55.9,46.9,51.7,61.2,40.7,69.1C29.8,77,12,78.4,-3.3,82.1C-18.6,85.8,-34.2,91.9,-47.8,87.2C-61.4,82.4,-73,66.9,-77.4,50.8C-81.8,34.8,-79.9,18.3,-78.2,2.6C-76.4,-13.1,-74.8,-28.8,-66.2,-40.1C-57.6,-51.4,-41.9,-58.4,-26.1,-63.7C-10.3,-69,5.6,-72.6,19.5,-70.9C33.5,-69.1,46.7,-62.4,43.6,-68.6Z" transform="translate(100 100)"/>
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
            Latest Blog Posts
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Insights, tutorials, and thoughts on software development and technology
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          {canScrollLeft && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/95 backdrop-blur shadow-lg border-accent/30 hover:bg-accent/10 hover:border-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {blogPosts.map((post, index) => (
              <div className="min-w-[350px] md:min-w-[400px] perspective-1000 transform-style-preserve-3d">
                <Card
                  key={post.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:scale-105 hover:rotate-y-12 hover:rotate-x-6 transform-gpu cursor-pointer bg-card/8 backdrop-blur-sm border border-white/6 hover:border-accent/50"
                >
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-tight text-white/90 transition-colors group-hover:text-accent">{post.title}</CardTitle>
                  <CardDescription className="text-base pt-2">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                </CardContent>
              </Card>
              </div>
            ))}
          </div>

          {canScrollRight && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/95 backdrop-blur shadow-lg border-accent/30 hover:bg-accent/10 hover:border-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Blog;
