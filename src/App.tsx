import { ArrowRight, ArrowUp, BrainCircuit, Code2, Languages, Linkedin } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, useReducedMotion } from 'motion/react';
import 'lenis/dist/lenis.css';
import PortfolioHeader, { type SectionId } from './components/portfolio-header/PortfolioHeader';
import ProjectsSection from './components/projects/ProjectsSection';
import TestimonialsSection from './components/testimonials/TestimonialsSection';
import { getSavedLanguage, i18n, translate, type Language } from './i18n';

gsap.registerPlugin(ScrollTrigger);

const revealVariants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

const staggerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

type TiltCardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

function TiltCard({ children, className, ...props }: TiltCardProps) {
  return (
    <div className={className} {...props}>{children}</div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('servicos');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [language, setLanguage] = useState<Language>(getSavedLanguage);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorHorizontalRef = useRef<SVGSVGElement>(null);
  const cursorVerticalRef = useRef<SVGSVGElement>(null);
  const turbulenceXRef = useRef<SVGFETurbulenceElement>(null);
  const turbulenceYRef = useRef<SVGFETurbulenceElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  
  const methodSectionRef = useRef<HTMLElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const servicesGridRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(any-pointer: fine)').matches;

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      lerp: 0.05, // Lower value = smoother/more delay
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const lenisTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(lenisTicker);

    gsap.ticker.lagSmoothing(0);

    const hoverCleanups: Array<() => void> = [];
    let cursorFrame = 0;
    let removeInitialMouseMove: (() => void) | undefined;
    const cursorLines = [cursorHorizontalRef.current, cursorVerticalRef.current].filter(Boolean) as SVGSVGElement[];

    if (!reduceMotion && hasFinePointer && cursorLines.length === 2) {
      document.documentElement.classList.add('has-crosshair-cursor');

      const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const renderedMouse = { x: mouse.x, y: mouse.y };
      const setHorizontalY = gsap.quickSetter(cursorHorizontalRef.current, 'y', 'px');
      const setVerticalX = gsap.quickSetter(cursorVerticalRef.current, 'x', 'px');
      const turbulence = { value: 0 };

      gsap.set(cursorLines, { opacity: 0 });

      const cursorNoiseTimeline = gsap.timeline({
        paused: true,
        onStart: () => {
          if (cursorHorizontalRef.current && cursorVerticalRef.current) {
            cursorHorizontalRef.current.style.filter = 'url(#filter-noise-x)';
            cursorVerticalRef.current.style.filter = 'url(#filter-noise-y)';
          }
        },
        onUpdate: () => {
          const value = String(turbulence.value);
          turbulenceXRef.current?.setAttribute('baseFrequency', value);
          turbulenceYRef.current?.setAttribute('baseFrequency', value);
        },
        onComplete: () => {
          if (cursorHorizontalRef.current && cursorVerticalRef.current) {
            cursorHorizontalRef.current.style.filter = 'none';
            cursorVerticalRef.current.style.filter = 'none';
          }
        },
      }).to(turbulence, {
        value: 0,
        startAt: { value: 0.9 },
        duration: 0.5,
        ease: 'power1.out',
      });

      const updateMousePosition = (event: MouseEvent) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
      };

      const renderCursor = () => {
        renderedMouse.x += (mouse.x - renderedMouse.x) * 0.16;
        renderedMouse.y += (mouse.y - renderedMouse.y) * 0.16;
        setVerticalX(renderedMouse.x);
        setHorizontalY(renderedMouse.y);
        cursorFrame = requestAnimationFrame(renderCursor);
      };

      const startCursor = (event: MouseEvent) => {
        updateMousePosition(event);
        renderedMouse.x = mouse.x;
        renderedMouse.y = mouse.y;
        gsap.to(cursorLines, { opacity: 1, duration: 0.6, ease: 'power3.out' });
        renderCursor();
        window.removeEventListener('mousemove', startCursor);
      };

      const enterInteractive = () => cursorNoiseTimeline.restart();
      const leaveInteractive = () => cursorNoiseTimeline.progress(1).pause();

      window.addEventListener('mousemove', updateMousePosition);
      window.addEventListener('mousemove', startCursor);
      removeInitialMouseMove = () => window.removeEventListener('mousemove', startCursor);

      document.querySelectorAll<HTMLElement>('a, button, input, textarea, select, [role="button"], [data-hover-lift]').forEach((element) => {
        element.addEventListener('mouseenter', enterInteractive);
        element.addEventListener('mouseleave', leaveInteractive);
        hoverCleanups.push(() => {
          element.removeEventListener('mouseenter', enterInteractive);
          element.removeEventListener('mouseleave', leaveInteractive);
        });
      });

      hoverCleanups.push(() => {
        window.removeEventListener('mousemove', updateMousePosition);
        removeInitialMouseMove?.();
        cancelAnimationFrame(cursorFrame);
        cursorNoiseTimeline.kill();
        document.documentElement.classList.remove('has-crosshair-cursor');
      });
    }

    const ctx = gsap.context(() => {
      // Set up ScrollTrigger for nav sections
      const sections: SectionId[] = ['servicos', 'projetos', 'metodo', 'contato'];
      
      sections.forEach(sec => {
        ScrollTrigger.create({
          trigger: `#${sec}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveSection(sec),
          onEnterBack: () => setActiveSection(sec),
        });
      });

      if (reduceMotion) return;

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo('[data-hero-title]',
          { autoAlpha: 0, y: 34, clipPath: 'inset(0% 0% 100% 0%)' },
          { autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9 },
          0
        )
        .from('[data-hero-sub]', {
          autoAlpha: 0,
          y: 24,
          filter: 'blur(8px)',
          duration: 0.7,
        }, '-=0.55')
        .from('[data-hero-cta]', {
          autoAlpha: 0,
          y: 20,
          duration: 0.6,
        }, '-=0.45');

      gsap.utils.toArray<HTMLElement>('[data-counter]').forEach((element) => {
        const target = Number(element.dataset.counter);
        if (Number.isNaN(target)) return;

        const value = { current: 0 };
        const prefix = element.dataset.prefix ?? '';
        const suffix = element.dataset.suffix ?? '';

        gsap.to(value, {
          current: target,
          duration: 1.6,
          ease: 'power2.out',
          snap: { current: 1 },
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            element.textContent = `${prefix}${Math.round(value.current).toLocaleString(document.documentElement.lang)}${suffix}`;
          },
        });
      });

      // Deck shuffle: service cards start stacked and spread into the grid on scroll
      if (servicesGridRef.current) {
        const cards = gsap.utils.toArray<HTMLElement>(':scope > *', servicesGridRef.current);
        const firstCard = cards[0];

        if (firstCard && cards.length > 1) {
          const deck = gsap.timeline({
            scrollTrigger: {
              trigger: servicesGridRef.current,
              start: 'top 85%',
              end: 'top 35%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          cards.forEach((card, i) => {
            gsap.set(card, { zIndex: cards.length - i, transformOrigin: 'center center' });
            deck.fromTo(card,
              {
                x: () => firstCard.offsetLeft - card.offsetLeft,
                y: () => firstCard.offsetTop - card.offsetTop,
                rotate: (i - 1) * 5,
                scale: 0.9,
                autoAlpha: i === 0 ? 1 : 0.85,
              },
              {
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 1,
                ease: 'power2.out',
              },
              i * 0.18
            );
          });
        }
      }

        // Method section: line fill + dot glow remain scroll-scrubbed by GSAP.
      if (methodSectionRef.current && timelineLineRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: methodSectionRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          }
        });

        tl.to(timelineLineRef.current, { height: '100%', ease: 'none', duration: 1 }, 0);

        const methodSteps = gsap.utils.toArray<HTMLElement>('.method-step', methodSectionRef.current);
        const stepDots = [step1Ref.current, step2Ref.current, step3Ref.current];

        methodSteps.forEach((step, i) => {
          const at = i * 0.33;

          const dot = stepDots[i];
          if (dot) {
            tl.to(dot, {
              borderColor: '#14213D',
              boxShadow: '0 0 0 6px rgba(20, 33, 61, 0.18)',
              scale: 1.18,
              duration: 0.16,
              yoyo: true,
              repeat: 1,
            }, at + 0.2);
          }
        });
      }
    }, rootRef);

    return () => {
      hoverCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(lenisTicker);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    void i18n.changeLanguage(language);
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.title = translate(language, 'meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', translate(language, 'meta.description'));
  }, [language]);

  const t = (key: string, values?: Record<string, string>) => translate(language, key, values);
  const whatsappUrl = `https://wa.me/5574999835227?text=${encodeURIComponent(language === 'en' ? 'Hello, I would like to talk about a project' : language === 'es' ? 'Hola, me gustaría hablar sobre un proyecto' : language === 'pt-PT' ? 'Olá, gostaria de falar sobre um projeto' : 'Olá, gostaria de falar sobre um projeto')}`;
  const revealProps = shouldReduceMotion ? {} : {
    variants: revealVariants,
    initial: 'hidden' as const,
    whileInView: 'show' as const,
    viewport: { once: true, margin: '0px 0px -12% 0px' },
  };
  const staggerProps = shouldReduceMotion ? {} : {
    variants: staggerVariants,
    initial: 'hidden' as const,
    whileInView: 'show' as const,
    viewport: { once: true, margin: '0px 0px -18% 0px' },
  };
  const staggerItemProps = shouldReduceMotion ? {} : { variants: staggerItemVariants };

  const scrollToSection = (id: SectionId) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(`#${id}`, { offset: -80 }); // offset for header height
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-brand-bg font-sans selection:bg-brand-accent selection:text-black relative z-10">
      {/* Glow orbs */}
      <div aria-hidden="true" className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-accent/[0.05] blur-[120px]" style={{ mixBlendMode: 'screen' as React.CSSProperties['mixBlendMode'] }} />
        <div className="absolute top-[40%] -left-40 w-[500px] h-[500px] rounded-full bg-brand-accent/[0.04] blur-[120px]" style={{ mixBlendMode: 'screen' as React.CSSProperties['mixBlendMode'] }} />
        <div className="absolute bottom-0 right-[20%] w-[400px] h-[400px] rounded-full bg-brand-accent/[0.03] blur-[100px]" style={{ mixBlendMode: 'screen' as React.CSSProperties['mixBlendMode'] }} />
      </div>
      <div className="crosshair-cursor" aria-hidden="true">
        <svg ref={cursorHorizontalRef} className="crosshair-cursor__line crosshair-cursor__line--horizontal" viewBox="0 0 200 20" preserveAspectRatio="none">
          <defs>
            <filter id="filter-noise-x" x="-50%" y="-50%" width="200%" height="200%" filterUnits="objectBoundingBox">
              <feTurbulence ref={turbulenceXRef} type="fractalNoise" baseFrequency="0" numOctaves="1" result="warp" />
              <feOffset dx="-30" result="warpOffset" />
              <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="30" in="SourceGraphic" in2="warpOffset" />
            </filter>
          </defs>
          <line className="crosshair-cursor__line-element" x1="0" y1="10" x2="200" y2="10" shapeRendering="crispEdges" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg ref={cursorVerticalRef} className="crosshair-cursor__line crosshair-cursor__line--vertical" viewBox="0 0 20 200" preserveAspectRatio="none">
          <defs>
            <filter id="filter-noise-y" x="-50%" y="-50%" width="200%" height="200%" filterUnits="objectBoundingBox">
              <feTurbulence ref={turbulenceYRef} type="fractalNoise" baseFrequency="0" numOctaves="1" result="warp" />
              <feOffset dy="-30" result="warpOffset" />
              <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="30" in="SourceGraphic" in2="warpOffset" />
            </filter>
          </defs>
          <line className="crosshair-cursor__line-element" x1="10" y1="0" x2="10" y2="200" shapeRendering="crispEdges" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* Header */}
      <PortfolioHeader
        activeSection={activeSection}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={scrollToSection}
      />

      <main>
        {/* Hero Section */}
        <section className="relative isolate mx-auto flex min-h-[calc(100svh_-_5rem)] max-w-[1200px] flex-col items-center justify-center px-6 pt-12 pb-16 text-center md:pt-16 md:pb-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden text-black/[0.06]">
            <Code2 className="absolute left-[8%] top-[12%] h-14 w-14 -rotate-12" strokeWidth={1.25} />
            <Languages className="absolute right-[9%] top-[22%] h-16 w-16 rotate-6" strokeWidth={1.1} />
            <BrainCircuit className="absolute left-[13%] bottom-[15%] h-[4.5rem] w-[4.5rem] rotate-6" strokeWidth={1.1} />
            <Linkedin className="absolute right-[13%] bottom-[19%] h-12 w-12 -rotate-6" strokeWidth={1.2} />
            <WhatsAppIcon className="absolute right-[32%] top-[9%] h-11 w-11 fill-current" />
          </div>
          <h1 data-hero-title className="font-display font-[800] text-[48px] md:text-[64px] leading-[1.1] tracking-[-2.56px] w-full max-w-[982px] mb-6 text-white">
            {t('hero.title')}
          </h1>
            <p data-hero-sub className="text-[18px] leading-[32px] text-white/50 max-w-[906px] mb-10">
            {t('hero.subtitle')}
            </p>
          <div data-hero-cta className="flex flex-col sm:flex-row items-center gap-4">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" data-hover-lift className="bg-brand-accent text-black shadow-sm rounded-xl px-8 py-4 flex items-center gap-2 hover:bg-brand-accent/90 transition-colors">
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              <span className="font-mono text-[13px] font-bold uppercase tracking-[1.3px]">{t('common.whatsapp')}</span>
            </a>
            <a href="#projetos" onClick={(e) => handleNavClick(e, 'projetos')} data-hover-lift className="border border-white/20 rounded-xl px-8 py-4 flex items-center gap-2 hover:bg-white/5 transition-colors">
              <span className="font-mono text-[13px] font-medium uppercase tracking-[1.3px] text-white">{t('hero.projects')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </a>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-brand-surface border-y border-white/[0.06] px-6 py-0 sm:py-12">
          <motion.div className="max-w-[1200px] mx-auto grid grid-cols-1 divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0" {...staggerProps}>
            <motion.div className="flex items-center justify-between gap-6 px-1 py-5 sm:flex-col sm:justify-center sm:gap-0 sm:px-4 sm:py-0" {...staggerItemProps}>
              <span className="font-display text-[28px] leading-[34px] font-bold text-white tabular-nums shrink-0 sm:text-[32px] sm:leading-[40px]" data-counter="20" data-suffix="+">20+</span>
              <span className="max-w-[210px] text-right font-mono text-[11px] uppercase leading-[1.45] tracking-[1.1px] font-medium text-white/40 sm:mt-2 sm:max-w-none sm:text-center sm:text-[13px] sm:tracking-[1.3px]">{t('stats.projects')}</span>
            </motion.div>
            <motion.div className="flex items-center justify-between gap-6 px-1 py-5 sm:flex-col sm:justify-center sm:gap-0 sm:px-4 sm:py-0" {...staggerItemProps}>
              <span className="font-display text-[28px] leading-[34px] font-bold text-white tabular-nums shrink-0 sm:text-[32px] sm:leading-[40px]">{t('stats.volumeValue')}</span>
              <span className="max-w-[210px] text-right font-mono text-[11px] uppercase leading-[1.45] tracking-[1.1px] font-medium text-white/40 sm:mt-2 sm:max-w-none sm:text-center sm:text-[13px] sm:tracking-[1.3px]">{t('stats.volume')}</span>
            </motion.div>
            <motion.div className="flex items-center justify-between gap-6 px-1 py-5 sm:flex-col sm:justify-center sm:gap-0 sm:px-4 sm:py-0" {...staggerItemProps}>
              <span className="font-display text-[28px] leading-[34px] font-bold text-white tabular-nums shrink-0 sm:text-[32px] sm:leading-[40px]" data-counter="3" data-suffix="+">3+</span>
              <span className="max-w-[210px] text-right font-mono text-[11px] uppercase leading-[1.45] tracking-[1.1px] font-medium text-white/40 sm:mt-2 sm:max-w-none sm:text-center sm:text-[13px] sm:tracking-[1.3px]">{t('stats.years')}</span>
            </motion.div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="max-w-[1200px] mx-auto px-6 py-32 flex flex-col items-center">
          <motion.h2 className="font-display font-[700] text-[40px] leading-[48px] tracking-[-0.8px] text-white mb-16 text-center max-w-[768px]" {...revealProps}>
            {t('services.title')}
          </motion.h2>
          
          <div ref={servicesGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {/* Service 1 */}
            <TiltCard className="h-full">
              <div className="glass-card shadow-[0_4px_20px_rgba(0,0,0,0.3)] rounded-lg p-8 flex flex-col items-start gap-3 h-full">
                <div className="flex items-start justify-between w-full mb-2">
                  <img src="/icons/3d/computer.png" alt="" aria-hidden="true" width="96" height="96" loading="lazy" decoding="async" className="w-24 h-24 object-contain" />
                  <span className="font-mono text-[16px] text-white/30">01</span>
                </div>
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mt-2">
                  {t('services.site.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[26px] text-white/50 mt-1">
                  {t('services.site.body')}
                </p>
                <a href={`https://wa.me/5574999835227?text=${encodeURIComponent(t('services.site.cta'))}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[14px] font-medium text-white hover:text-brand-accent/70 transition-colors mt-auto pt-4">
                  {t('services.site.cta')} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </TiltCard>

            {/* Service 2 */}
            <TiltCard className="h-full">
              <div className="glass-card shadow-[0_0_0_1px_rgba(20,33,61,0.15)] rounded-lg p-8 flex flex-col items-start gap-3 relative overflow-hidden group h-full">
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-brand-accent/[0.10] rounded-full blur-2xl -z-0" />
                <div className="flex items-start justify-between w-full mb-2 relative z-10">
                  <img src="/icons/3d/chart.png" alt="" aria-hidden="true" width="96" height="96" loading="lazy" decoding="async" className="w-24 h-24 object-contain" />
                  <span className="font-mono text-[16px] text-white/30">02</span>
                </div>
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mt-2 relative z-10">
                  {t('services.systems.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[26px] text-white/50 mt-1 relative z-10">
                  {t('services.systems.body')}
                </p>
                <a href={`https://wa.me/5574999835227?text=${encodeURIComponent(t('services.systems.cta'))}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[14px] font-medium text-white hover:text-brand-accent/70 transition-colors mt-auto pt-4 relative z-10">
                  {t('services.systems.cta')} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </TiltCard>

            {/* Service 3 */}
            <TiltCard className="h-full">
              <div className="glass-card shadow-[0_4px_20px_rgba(0,0,0,0.3)] rounded-lg p-8 flex flex-col items-start gap-3 h-full">
                <div className="flex items-start justify-between w-full mb-2">
                  <img src="/icons/3d/setting.png" alt="" aria-hidden="true" width="96" height="96" loading="lazy" decoding="async" className="w-24 h-24 object-contain" />
                  <span className="font-mono text-[16px] text-white/30">03</span>
                </div>
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mt-2">
                  {t('services.automation.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[26px] text-white/50 mt-1">
                  {t('services.automation.body')}
                </p>
                <a href={`https://wa.me/5574999835227?text=${encodeURIComponent(t('services.automation.cta'))}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[14px] font-medium text-white hover:text-brand-accent/70 transition-colors mt-auto pt-4">
                  {t('services.automation.cta')} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="bg-brand-surface border-y border-white/[0.06] py-32 px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-16">
            <motion.h2 className="font-display font-[700] text-[40px] leading-[48px] tracking-[-0.8px] text-white max-w-[729px]" {...revealProps}>
              {t('pain.title')}
            </motion.h2>
            
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" {...staggerProps}>
              {/* Pain Point 1 */}
              <motion.div className="glass-card pain-card rounded-lg p-8 flex flex-col" {...staggerItemProps}>
                <img src="/icons/3d/calculator.png" alt="" aria-hidden="true" width="80" height="80" loading="lazy" decoding="async" className="w-20 h-20 object-contain mb-4" />
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-3">
                  {t('pain.growth.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[24px] text-white/50">
                  {t('pain.growth.body')}
                </p>
              </motion.div>

              {/* Pain Point 2 */}
              <motion.div className="glass-card pain-card rounded-lg p-8 flex flex-col" {...staggerItemProps}>
                <img src="/icons/3d/chat-bubble.png" alt="" aria-hidden="true" width="80" height="80" loading="lazy" decoding="async" className="w-20 h-20 object-contain mb-4" />
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-3">
                  {t('pain.whatsapp.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[24px] text-white/50">
                  {t('pain.whatsapp.body')}
                </p>
              </motion.div>

              {/* Pain Point 3 */}
              <motion.div className="glass-card pain-card rounded-lg p-8 flex flex-col" {...staggerItemProps}>
                <img src="/icons/3d/bulb.png" alt="" aria-hidden="true" width="80" height="80" loading="lazy" decoding="async" className="w-20 h-20 object-contain mb-4" />
                <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-3">
                  {t('pain.idea.title')}
                </h3>
                <p className="font-sans text-[16px] leading-[24px] text-white/50">
                  {t('pain.idea.body')}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <ProjectsSection language={language} />

        {/* Testimonials Section */}
        <TestimonialsSection language={language} />

        {/* Mid-page CTA */}
        <section className="bg-brand-surface border-y border-white/[0.06] py-32 px-6">
          <motion.div className="max-w-[1200px] mx-auto flex flex-col items-center text-center" {...revealProps}>
            <h2 className="font-display font-[700] text-[36px] md:text-[44px] leading-[1.15] tracking-[-0.8px] text-white max-w-[680px] mb-6">
              {t('cta.title')}
            </h2>
            <p className="font-sans text-[18px] leading-[32px] text-white/50 max-w-[560px] mb-10">
              {t('cta.body')}
            </p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" data-hover-lift className="bg-brand-accent text-black rounded-xl px-10 py-5 flex items-center gap-3 hover:bg-brand-accent/90 transition-colors">
              <WhatsAppIcon className="w-5 h-5 fill-current" />
              <span className="font-mono text-[14px] font-bold uppercase tracking-[1.4px]">{t('common.whatsapp')}</span>
            </a>
          </motion.div>
        </section>

        {/* Process Section */}
        <section id="metodo" ref={methodSectionRef} className="max-w-[1200px] mx-auto px-6 py-32 flex flex-col lg:flex-row items-start gap-16 lg:gap-32">
          <motion.h2 className="font-display font-[700] text-[40px] leading-[48px] tracking-[-0.8px] text-white w-full lg:w-[362px] shrink-0" {...revealProps}>
            {t('method.title').split('|').map((word, index) => <React.Fragment key={word}>{index > 0 && <br />}{word}.</React.Fragment>)}
          </motion.h2>
          
          <div className="relative pl-12 space-y-16 ml-2 lg:ml-0">
            <div className="absolute left-0 top-2 bottom-4 w-[2px] bg-white/[0.06]">
              <div ref={timelineLineRef} className="w-full bg-brand-accent" style={{ height: "0%" }} />
            </div>

            {/* Step 1 */}
            <motion.div className="relative flex flex-col method-step" {...revealProps}>
              <div ref={step1Ref} className="absolute -left-[58px] top-1 w-6 h-6 rounded-full border-4 border-white/20 bg-black transition-colors duration-300" />
              <span className="font-mono text-[13px] font-medium uppercase tracking-[1.3px] text-white/40 mb-2">{t('method.step', { number: '01' })}</span>
              <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-2">
                {t('method.discover.title')}
              </h3>
              <p className="font-sans text-[16px] leading-[26px] text-white/50">
                {t('method.discover.body')}
              </p>
            </motion.div>

             {/* Step 2 */}
             <motion.div className="relative flex flex-col method-step" {...revealProps}>
              <div ref={step2Ref} className="absolute -left-[58px] top-1 w-6 h-6 rounded-full border-4 border-white/20 bg-black transition-colors duration-300" />
              <span className="font-mono text-[13px] font-medium uppercase tracking-[1.3px] text-white/40 mb-2">{t('method.step', { number: '02' })}</span>
              <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-2">
                {t('method.build.title')}
              </h3>
              <p className="font-sans text-[16px] leading-[26px] text-white/50">
                {t('method.build.body')}
              </p>
            </motion.div>

             {/* Step 3 */}
             <motion.div className="relative flex flex-col method-step" {...revealProps}>
              <div ref={step3Ref} className="absolute -left-[58px] top-1 w-6 h-6 rounded-full border-4 border-white/20 bg-black transition-colors duration-300" />
              <span className="font-mono text-[13px] font-medium uppercase tracking-[1.3px] text-brand-accent mb-2">{t('method.step', { number: '03' })}</span>
              <h3 className="font-display font-[600] text-[24px] leading-[31px] tracking-[-0.24px] text-white mb-2">
                {t('method.adjust.title')}
              </h3>
              <p className="font-sans text-[16px] leading-[26px] text-white/50">
                {t('method.adjust.body')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contato" className="bg-brand-surface border-t border-white/[0.06] py-32 px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
            <motion.div className="flex flex-col flex-1" {...revealProps}>
              <h2 className="font-display font-[800] text-[48px] md:text-[64px] leading-[1.1] tracking-[-2.56px] text-white mb-6">
                {t('contact.title')}
              </h2>
              <p className="font-sans text-[18px] leading-[32px] text-white/50 mb-8 max-w-[568px]">
                {t('contact.body')}
              </p>
              
              <div className="flex flex-col gap-6">
                <a href="mailto:jvitorafb@gmail.com" className="flex items-center gap-4 group">
                  <img src="/icons/3d/mail.png" alt="" aria-hidden="true" width="56" height="56" loading="lazy" decoding="async" className="w-14 h-14 object-contain group-hover:scale-110 transition-transform" />
                  <span className="font-sans font-medium text-[16px] text-white/70 group-hover:underline">
                    jvitorafb@gmail.com
                  </span>
                </a>
                
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <WhatsAppIcon className="w-11 h-11 text-white fill-current group-hover:scale-110 transition-transform" />
                  <span className="font-sans font-medium text-[16px] text-white/70 group-hover:underline">
                    {t('common.whatsapp')}
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Contact Card */}
            <motion.div className="glass-card shadow-[0_4px_20px_rgba(0,0,0,0.3)] rounded-lg p-12 flex flex-col items-center flex-1 max-w-[632px]" data-hover-lift {...revealProps}>
              <img src="/icons/3d/flash.png" alt="" aria-hidden="true" width="112" height="112" loading="lazy" decoding="async" className="w-28 h-28 object-contain mb-4" />
              <h3 className="font-display font-[400] text-[16px] leading-[24px] text-white text-center mb-4">
                {t('contact.ready')}
              </h3>
              <p className="font-sans text-[16px] leading-[24px] text-white/50 text-center max-w-[476px] mb-8">
                {t('contact.cardBody')}
              </p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" data-hover-lift className="bg-brand-accent text-black w-full rounded py-4 flex items-center justify-center font-mono text-[13px] font-bold tracking-[1.3px] uppercase hover:bg-brand-accent/90 transition-colors">
                {t('contact.start')}
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp - mobile only */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.20)] hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label={t('common.whatsapp')}
      >
        <WhatsAppIcon className="w-7 h-7 fill-current" />
      </a>

      {/* Back to top */}
      <button
        onClick={() => lenisRef.current?.scrollTo(0)}
        className={`fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/[0.06] shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label={t('common.backToTop')}
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2} />
      </button>

      {/* Footer */}
      <footer className="bg-brand-surface border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
          <div className="font-display font-[700] text-[24px] tracking-[-0.24px] text-white">
            JVITOR
          </div>
          <div className="font-sans text-[16px] text-white/50">
            © 2026 <a href="https://geniusweb.online" target="_blank" rel="noreferrer" className="hover:underline">Genius Web</a>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/in/jvitorafb/" target="_blank" rel="noreferrer" className="font-mono text-[13px] font-medium tracking-[0.65px] text-white/50 hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/jvitorafb/" target="_blank" rel="noreferrer" className="font-mono text-[13px] font-medium tracking-[0.65px] text-white/50 hover:text-white transition-colors">
              Instagram
            </a>
            <a href="mailto:jvitorafb@gmail.com" className="font-mono text-[13px] font-medium tracking-[0.65px] text-white/50 hover:text-white transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
