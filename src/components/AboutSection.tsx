import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bean, Flame, Leaf } from 'lucide-react';
import { ABOUT_FEATURES } from '../data/cafeData';
import { DeviceCapabilities } from '../hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  capabilities: DeviceCapabilities;
}

export function AboutSection({ capabilities }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (capabilities.prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle editorial image clip reveal + gentle parallax
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(10% 0% 10% 0% round 28px)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { scale: 1.12, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      if (featuresRef.current) {
        gsap.fromTo(
          featuresRef.current.children,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  const renderIcon = (icon: (typeof ABOUT_FEATURES)[number]['icon']) => {
    switch (icon) {
      case 'bean':
        return <Bean className="h-5 w-5" strokeWidth={1.8} />;
      case 'leaf':
        return <Leaf className="h-5 w-5" strokeWidth={1.8} />;
      case 'flame':
        return <Flame className="h-5 w-5" strokeWidth={1.8} />;
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EAD0B2]/45 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Large Cinematic Café Interior Photograph */}
        <div className="lg:col-span-6">
          <div
            ref={imageWrapRef}
            className="relative overflow-hidden rounded-[28px] bg-[#351208] shadow-[0_28px_70px_rgba(53,18,8,0.18)]"
          >
            <img
              ref={imageRef}
              src="/images/about-interior.jpg"
              alt="The BrewHouse café and roastery warm interior"
              loading="lazy"
              className="aspect-[4/4.6] w-full object-cover will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#351208]/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FFF9EE]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#EAD0B2]">
                  Small-Batch Craft
                </p>
                <p className="mt-1 font-serif text-2xl italic">
                  Roasted daily for unhurried mornings
                </p>
              </div>
              <span className="hidden rounded-full border border-[#FFF0D2]/30 bg-[#351208]/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] backdrop-blur-sm sm:inline-block">
                Est. Roastery
              </span>
            </div>
          </div>
        </div>

        {/* Right: Heading, Description & Feature Icons */}
        <div className="lg:col-span-6">
          <div ref={textRef}>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87942]">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.02em] text-[#351208] sm:text-5xl md:text-6xl">
              MORE THAN A CAFÉ
            </h2>

            <p className="mt-6 font-serif text-2xl font-medium leading-snug text-[#542516]">
              Every cup begins long before the espresso machine hums — in high-altitude harvests, slow drum roasting, and tactile hospitality.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#542516]/85">
              At The BrewHouse, coffee is treated as an everyday ritual worth slowing down for. From hand-pulled ristrettos to 18-hour cold extractions and warm timber tables, every detail is composed to awaken the senses.
            </p>
          </div>

          {/* 3 Feature Blocks */}
          <div
            ref={featuresRef}
            className="mt-10 divide-y divide-[#542516]/15 border-y border-[#542516]/15"
          >
            {ABOUT_FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="flex items-start gap-5 py-5 transition-colors hover:bg-[#FFF9EE]/40 sm:px-2"
              >
                <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#351208] text-[#FFF0D2] shadow-[0_8px_18px_rgba(53,18,8,0.16)]">
                  {renderIcon(feature.icon)}
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-[#351208]">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#542516]/80">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
