import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { DeviceCapabilities } from '../hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

const Frappe3DScene = lazy(() =>
  import('./three/Frappe3DScene').then((m) => ({
    default: m.Frappe3DScene,
  }))
);

interface SpecialsSectionProps {
  capabilities: DeviceCapabilities;
  onExploreSpecials: () => void;
}

function ChocolateFrappeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-8 rounded-full bg-[#B87942]/20 blur-3xl" />
      <img
        src="/images/menu-mocha.jpg"
        alt="Chocolate Coffee Frappe with dark chocolate shards and espresso crema"
        loading="lazy"
        className="product-emerge-mask relative z-10 h-[320px] w-[320px] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.6)] md:h-[420px] md:w-[420px]"
      />
    </div>
  );
}

export function SpecialsSection({
  capabilities,
  onExploreSpecials,
}: SpecialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [mount3D, setMount3D] = useState(false);

  // Lazy-load 3D scene when approaching viewport
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMount3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (capabilities.prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        stageRef.current,
        { scale: 0.84, opacity: 0, y: 36 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );

      // Subtle parallax on giant editorial watermark
      gsap.fromTo(
        watermarkRef.current,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#351208] py-24 text-[#FFF9EE] md:py-32"
    >
      {/* Warm Caramel Ambient Radial Halo */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,121,66,0.28)_0%,rgba(53,18,8,0)_70%)] blur-2xl lg:h-[580px] lg:w-[580px]"
        aria-hidden="true"
      />

      {/* Giant Editorial Watermark Inspired by Stacked Advertising Typography */}
      <div
        ref={watermarkRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[20vw] font-black uppercase leading-none tracking-tighter text-[#FFF0D2]/[0.035]"
        aria-hidden="true"
      >
        SPECIALS
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12">
        {/* Left: Editorial Copy & CTA */}
        <div ref={contentRef} className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAD0B2]/25 bg-[#542516]/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#EAD0B2]">
            <Sparkles className="h-3.5 w-3.5 text-[#B87942]" />
            Signature Specials
          </div>

          <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.025em] text-[#FFF0D2] sm:text-5xl md:text-6xl">
            BREWED
            <span className="block text-[#B87942]">DIFFERENTLY</span>
          </h2>

          <p className="mt-6 max-w-lg font-serif text-2xl italic leading-snug text-[#EAD0B2]">
            Our exclusive in-house creations loved by coffee enthusiasts.
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FFF9EE]/75 sm:text-base">
            Featuring our double-dark Chocolate Coffee Frappe — cold-extracted espresso whipped with Belgian dark cacao, ribbons of burnt caramel, freshly whipped sweet cream, and suspended dark chocolate shards.
          </p>

          {/* Tasting Notes Pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {['70% Dark Cacao', 'House Caramel Drizzle', 'Single-Origin Espresso', 'Whipped Cream'].map(
              (note) => (
                <span
                  key={note}
                  className="rounded-full border border-[#EAD0B2]/20 bg-[#542516]/45 px-3.5 py-1.5 text-xs font-semibold text-[#EAD0B2]"
                >
                  {note}
                </span>
              )
            )}
          </div>

          <div className="mt-9">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreSpecials}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#FFF0D2] px-7 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#351208] shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#EAD0B2]"
            >
              <span>EXPLORE SPECIALS</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>

        {/* Right: Photorealistic 3D Chocolate Coffee Frappe */}
        <div
          ref={stageRef}
          className="relative h-[400px] w-full sm:h-[480px] lg:col-span-6 lg:h-[560px]"
        >
          {capabilities.hasWebGL && mount3D ? (
            <Suspense fallback={<ChocolateFrappeFallback />}>
              <Frappe3DScene
                variant="chocolate"
                isMobile={capabilities.isMobile}
                prefersReducedMotion={capabilities.prefersReducedMotion}
              />
            </Suspense>
          ) : (
            <ChocolateFrappeFallback />
          )}
        </div>
      </div>
    </section>
  );
}
