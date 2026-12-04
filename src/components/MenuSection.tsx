import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MenuProduct, SIGNATURE_FAVOURITES } from '../data/cafeData';
import { DeviceCapabilities } from '../hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

const Frappe3DScene = lazy(() =>
  import('./three/Frappe3DScene').then((m) => ({
    default: m.Frappe3DScene,
  }))
);

interface MenuSectionProps {
  capabilities: DeviceCapabilities;
  onSelectProduct: (product: MenuProduct) => void;
}

interface MenuCardProps {
  product: MenuProduct;
  index: number;
  capabilities: DeviceCapabilities;
  onSelect: (product: MenuProduct) => void;
}

function MenuProductCard({ product, index, capabilities, onSelect }: MenuCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);
  const productWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const [inView3D, setInView3D] = useState(false);

  // Lazy-mount 3D canvas for Caramel Frappe only when near viewport
  useEffect(() => {
    if (product.id !== 'caramel-frappe' || !cardRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [product.id]);

  // Independent 3-stage GSAP ScrollTrigger reveal per product
  useEffect(() => {
    if (!cardRef.current) return;

    if (capabilities.prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const startRotY = product.parabolaVariant === 'left' ? -18 : 18;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: capabilities.isMobile ? 'top 84%' : 'top 78%',
          once: true,
        },
      });

      // Stage 1: Organic brown parabola / circular shape scales 0.3 -> 1
      tl.fromTo(
        shapeRef.current,
        { scale: 0.3, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.62,
          ease: 'power3.out',
        },
        0
      )
        // Stage 2: Product emerges from the brown shape (opacity 0->1, scale 0.7->1, 3D rotation)
        .fromTo(
          productWrapRef.current,
          {
            opacity: 0,
            scale: 0.7,
            y: 30,
            rotateY: startRotY,
            rotateX: 10,
            transformPerspective: 1100,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            duration: 0.74,
            ease: 'power3.out',
          },
          0.36
        )
        // Stage 3a: Product name slides upward
        .fromTo(
          nameRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
          0.74
        )
        // Stage 3b: Description fades in
        .fromTo(
          descRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
          0.92
        )
        // Stage 3c: Price appears last
        .fromTo(
          priceRef.current,
          { y: 14, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.4)' },
          1.1
        )
        // Stage 3d: CTA arrow animates
        .fromTo(
          arrowRef.current,
          { x: -12, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
          1.22
        );
    }, cardRef);

    return () => ctx.revert();
  }, [capabilities.isMobile, capabilities.prefersReducedMotion, product.parabolaVariant]);

  const isOdd = index % 2 === 1;
  const isCaramelFrappe = product.id === 'caramel-frappe';

  return (
    <article
      ref={cardRef}
      className={`group relative flex flex-col rounded-[2rem] border border-[#542516]/12 bg-[#FFF9EE]/75 p-6 shadow-[0_18px_50px_rgba(53,18,8,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(53,18,8,0.12)] sm:p-8 ${
        isOdd ? 'md:mt-16' : ''
      }`}
    >
      {/* Top index tag */}
      <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-[#542516]/70">
        <span>{product.accentLabel}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#B87942]" />
      </div>

      {/* Visual Stage Area: Stage 1 (Brown Parabola) + Stage 2 (3D Product Emergence) */}
      <div className="relative flex h-[300px] w-full items-center justify-center overflow-visible sm:h-[340px]">
        {/* Stage 1: Organic Coffee-Brown Parabola / Circular Shape */}
        <div
          ref={shapeRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 360 360"
            className="h-[265px] w-[265px] transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:h-[305px] sm:w-[305px]"
          >
            {product.parabolaVariant === 'left' ? (
              <path
                d="M180 22 C278 22, 336 86, 334 184 C332 282, 260 338, 168 334 C76 330, 22 264, 28 172 C34 80, 96 22, 180 22 Z"
                fill="#351208"
              />
            ) : (
              <path
                d="M184 26 C276 32, 338 98, 330 192 C322 286, 250 338, 158 332 C66 326, 22 254, 30 164 C38 74, 102 20, 184 26 Z"
                fill="#441A0C"
              />
            )}
            <circle cx="180" cy="180" r="118" fill="#542516" opacity="0.45" />
          </svg>
        </div>

        {/* Stage 2: Product Image or 3D Model emerging from the brown shape */}
        <div
          ref={productWrapRef}
          className="relative z-10 flex h-full w-full items-center justify-center will-change-transform"
        >
          {isCaramelFrappe && capabilities.hasWebGL ? (
            <div className="h-[290px] w-[290px] sm:h-[330px] sm:w-[330px]">
              {inView3D ? (
                <Suspense
                  fallback={
                    <img
                      src="/images/menu-iced-coffee.jpg"
                      alt={product.name}
                      loading="lazy"
                      className="product-emerge-mask h-full w-full object-contain"
                    />
                  }
                >
                  <Frappe3DScene
                    variant="caramel"
                    isMobile={capabilities.isMobile}
                    prefersReducedMotion={capabilities.prefersReducedMotion}
                  />
                </Suspense>
              ) : (
                <img
                  src="/images/menu-iced-coffee.jpg"
                  alt={product.name}
                  loading="lazy"
                  className="product-emerge-mask h-full w-full object-contain"
                />
              )}
            </div>
          ) : (
            <motion.img
              src={isCaramelFrappe ? '/images/menu-iced-coffee.jpg' : product.image}
              alt={product.name}
              loading="lazy"
              whileHover={
                capabilities.prefersReducedMotion
                  ? undefined
                  : { scale: 1.05, y: -6, rotate: product.parabolaVariant === 'left' ? -1.5 : 1.5 }
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="product-emerge-mask h-[265px] w-[265px] rounded-full object-cover drop-shadow-[0_22px_28px_rgba(24,8,2,0.55)] sm:h-[300px] sm:w-[300px]"
            />
          )}
        </div>
      </div>

      {/* Stage 3: Product Information */}
      <div className="mt-5 border-t border-[#542516]/12 pt-5">
        <div className="flex items-end justify-between gap-4">
          <div className="overflow-hidden">
            <h3
              ref={nameRef}
              className="font-display text-2xl font-extrabold tracking-tight text-[#351208] sm:text-[1.75rem]"
            >
              {product.name}
            </h3>
          </div>

          <span
            ref={priceRef}
            className="shrink-0 rounded-full bg-[#351208] px-4 py-1 font-display text-lg font-extrabold text-[#FFF0D2]"
          >
            {product.price}
          </span>
        </div>

        <div ref={descRef} className="mt-2.5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87942]">
            {product.tagline}
          </p>
          <p className="text-sm leading-relaxed text-[#542516]/85">
            {product.notes}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <motion.button
            type="button"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(product)}
            className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#351208] transition-colors hover:text-[#B87942]"
          >
            <span>Order {product.name}</span>
            <span
              ref={arrowRef}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#542516]/25 bg-[#FFF0D2] text-[#351208] transition-colors group-hover:border-[#351208] group-hover:bg-[#351208] group-hover:text-[#FFF0D2]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </motion.button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({ capabilities, onSelectProduct }: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (capabilities.prefersReducedMotion || !headingRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.prefersReducedMotion]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF0D2] py-24 md:py-32"
    >
      {/* Subtle architectural background curve */}
      <div
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#EAD0B2]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Editorial Section Header */}
        <div
          ref={headingRef}
          className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-[#542516]/15 pb-8 md:mb-20 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87942]">
              Curated Espresso &amp; Cold Bar
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-[-0.02em] text-[#351208] sm:text-5xl md:text-6xl">
              SIGNATURE FAVOURITES
            </h2>
          </div>

          <p className="max-w-sm font-serif text-xl italic leading-relaxed text-[#542516]/90">
            Four house icons poured to order — balanced roast depth, chilled textures, and warm caramel notes.
          </p>
        </div>

        {/* Asymmetric 2x2 Grid with Independent 3-Stage ScrollTrigger Reveals */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
          {SIGNATURE_FAVOURITES.map((product, idx) => (
            <MenuProductCard
              key={product.id}
              product={product}
              index={idx}
              capabilities={capabilities}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
