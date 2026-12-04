import { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { DeviceCapabilities } from '../hooks/useCapabilities';
import { HeroFallback } from './three/HeroFallback';

const IcedCoffeeHeroScene = lazy(() =>
  import('./three/IcedCoffeeHeroScene').then((m) => ({
    default: m.IcedCoffeeHeroScene,
  }))
);

interface HeroSectionProps {
  capabilities: DeviceCapabilities;
  onOrderClick: () => void;
  onExploreMenu: () => void;
}

export function HeroSection({
  capabilities,
  onOrderClick,
  onExploreMenu,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parabolaRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordIcedRef = useRef<HTMLSpanElement>(null);
  const wordCoffeeRef = useRef<HTMLSpanElement>(null);
  const subCopyRef = useRef<HTMLDivElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (capabilities.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Stage 1-2: Dark brown organic parabola expands smoothly from the right
      tl.fromTo(
        parabolaRef.current,
        { xPercent: 32, scaleX: 0.45, opacity: 0 },
        { xPercent: 0, scaleX: 1, opacity: 1, duration: 0.95 },
        0.08
      )
        .fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 1.1 },
          0.35
        )
        // Stage 8: Staggered headline reveal
        .fromTo(
          [wordIcedRef.current, wordCoffeeRef.current],
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
          0.78
        )
        // Stage 9: Description, rule, tagline, and CTA slide into place
        .fromTo(
          subCopyRef.current,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          1.1
        )
        .fromTo(
          ctaRowRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          1.28
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#FFF0D2] pt-24 pb-14 lg:pt-20 lg:pb-10"
    >
      {/* Massive dark coffee-brown organic parabola emerging from the right */}
      <div
        ref={parabolaRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-full origin-right lg:w-[58%]"
        aria-hidden="true"
      >
        {/* Desktop right-side sweeping organic parabola */}
        <svg
          viewBox="0 0 900 1000"
          preserveAspectRatio="none"
          className="hidden h-full w-full lg:block"
        >
          <path
            d="M 360 0 C 120 230, 65 560, 320 1000 L 900 1000 L 900 0 Z"
            fill="#4A2012"
          />
          <path
            d="M 410 0 C 180 250, 125 570, 375 1000 L 900 1000 L 900 0 Z"
            fill="#351208"
            opacity="0.72"
          />
        </svg>

        {/* Mobile/Tablet bottom-half organic parabola */}
        <svg
          viewBox="0 0 800 900"
          preserveAspectRatio="none"
          className="h-full w-full lg:hidden"
        >
          <path
            d="M 0 510 C 220 400, 580 400, 800 510 L 800 900 L 0 900 Z"
            fill="#4A2012"
          />
          <path
            d="M 0 550 C 240 450, 560 450, 800 550 L 800 900 L 0 900 Z"
            fill="#351208"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Subtle ambient caramel spotlight behind the 3D iced coffee glass */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute bottom-10 right-1/2 h-[360px] w-[360px] translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,121,66,0.34)_0%,rgba(84,37,22,0)_70%)] blur-2xl lg:bottom-auto lg:right-[14%] lg:top-1/2 lg:h-[520px] lg:w-[520px] lg:translate-x-0 lg:-translate-y-1/2"
        aria-hidden="true"
      />

      {/* Main Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 md:px-10 lg:grid-cols-12 lg:gap-4">
        {/* Left: Editorial Typography & Description */}
        <div className="lg:col-span-6 lg:pr-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#542516]/20 bg-[#FFF9EE]/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#542516]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B87942]" />
            The BrewHouse Signature Campaign
          </div>

          <h1 className="font-display text-[3.5rem] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#351208] sm:text-[4.75rem] xl:text-[5.8rem]">
            <span className="block overflow-hidden">
              <span ref={wordIcedRef} className="block">
                ICED
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={wordCoffeeRef} className="block text-[#4B2012]">
                COFFEE
              </span>
            </span>
          </h1>

          <div ref={subCopyRef} className="mt-7 max-w-md space-y-5">
            <p className="font-serif text-2xl font-medium leading-snug text-[#351208]/90 sm:text-[1.75rem]">
              A Perfect Blend of Taste &amp; Refreshment.
            </p>

            <div className="h-[2px] w-full max-w-[300px] bg-[#351208]/85" />

            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-[#351208] sm:text-base">
              SIP THE MOMENT.
            </p>
          </div>

          <div
            ref={ctaRowRef}
            className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOrderClick}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#351208] py-2 pl-6 pr-2.5 text-sm font-bold uppercase tracking-[0.12em] text-[#FFF9EE] shadow-[0_14px_30px_rgba(53,18,8,0.28)] transition-colors hover:bg-[#542516]"
            >
              <span>ORDER NOW</span>
              <span className="rounded-full bg-[#FFF0D2] px-4 py-1.5 font-display text-base font-extrabold tracking-tight text-[#351208] transition-transform duration-300 group-hover:scale-105">
                ₹80
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ x: 3 }}
              onClick={onExploreMenu}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#351208] transition-colors hover:text-[#B87942]"
            >
              <span>View Menu</span>
              <ArrowDownRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Right: Large Photorealistic 3D Iced Coffee Glass */}
        <div className="relative h-[430px] w-full sm:h-[510px] lg:col-span-6 lg:h-[650px]">
          {capabilities.hasWebGL ? (
            <Suspense fallback={<HeroFallback />}>
              <IcedCoffeeHeroScene
                isMobile={capabilities.isMobile}
                prefersReducedMotion={capabilities.prefersReducedMotion}
              />
            </Suspense>
          ) : (
            <HeroFallback />
          )}

          {/* Subtle interactive hint badge on desktop */}
          {capabilities.hasWebGL && !capabilities.isMobile && (
            <div className="pointer-events-none absolute bottom-3 right-4 rounded-full border border-[#FFF0D2]/20 bg-[#351208]/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAD0B2] backdrop-blur-sm">
              Interactive 3D • Move Cursor
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
