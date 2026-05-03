import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { SiPython, SiReact, SiNodedotjs, SiTensorflow, SiMongodb } from "react-icons/si";

export function Hero() {
  const [init, setInit] = useState(false);
  const typedText = useTypewriter([
    "AI/ML Engineer",
    "AI Automation Engineer",
    "Agentic AI Builder"
  ], 100, 2000);

  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(line1Ref.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
      .fromTo(
        nameRef.current?.children || [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.4 },
        "-=0.2"
      )
      .fromTo(line3Ref.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.2")
      .fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
      .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
      .fromTo(iconsRef.current?.children || [], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, ease: "back.out(1.7)", duration: 0.5 }, "-=0.2");

  }, []);

  const handleScrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="#" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" ref={containerRef}>
      {init && (
        <Particles
          id="tsparticles"
          className="absolute inset-0 z-0"
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 120,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
              },
              modes: {
                repulse: { distance: 100, duration: 0.4 },
              },
            },
            particles: {
              color: { value: ["#00d4ff", "#64ffda"] },
              links: {
                color: "#00d4ff",
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 1,
                straight: false,
              },
              number: {
                density: { enable: true, area: 800 },
                value: 60,
              },
              opacity: { value: 0.3 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
      )}

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-start justify-center">
        <div ref={line1Ref} className="font-mono text-primary mb-4 text-lg md:text-xl">
          Hi, I'm
        </div>
        
        <h1 ref={nameRef} className="text-5xl md:text-7xl lg:text-8xl font-bold font-sans text-foreground mb-2 tracking-tight">
          {"Abu Zar Farid".split("").map((char, i) => (
            <span key={i} className="inline-block" style={{ minWidth: char === " " ? "0.5em" : "auto" }}>
              {char}
            </span>
          ))}
        </h1>

        <div ref={line3Ref} className="h-[40px] md:h-[60px] flex items-center mb-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-secondary">
            {typedText}<span className="animate-pulse">|</span>
          </h2>
        </div>

        <p ref={subRef} className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Building intelligent systems that think, reason, and act.
        </p>

        <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mb-16">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 glow-border transition-all"
            onClick={handleScrollToProjects}
            data-testid="button-hero-projects"
          >
            View My Work
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary/10 text-lg px-8 transition-all"
            asChild
            data-testid="button-hero-cv"
          >
            <a href="/cv.pdf" download>
              Download CV
            </a>
          </Button>
        </div>

        <div ref={iconsRef} className="flex items-center gap-6 text-muted-foreground/50">
          <SiPython className="w-8 h-8 hover:text-[#3776AB] transition-colors hover:-translate-y-1 duration-300" />
          <SiReact className="w-8 h-8 hover:text-[#61DAFB] transition-colors hover:-translate-y-1 duration-300" />
          <SiNodedotjs className="w-8 h-8 hover:text-[#339933] transition-colors hover:-translate-y-1 duration-300" />
          <SiTensorflow className="w-8 h-8 hover:text-[#FF6F00] transition-colors hover:-translate-y-1 duration-300" />
          <SiMongodb className="w-8 h-8 hover:text-[#47A248] transition-colors hover:-translate-y-1 duration-300" />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow text-muted-foreground">
        <span className="text-xs font-mono tracking-widest uppercase opacity-70">Scroll</span>
        <ChevronDown className="w-5 h-5 opacity-70" />
      </div>
    </section>
  );
}
