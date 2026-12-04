import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/cafeData';
import { DeviceCapabilities } from '../hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  capabilities: DeviceCapabilities;
}

export function GallerySection({ capabilities }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (capabilities.prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const item = GALLERY_ITEMS[index];
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (!capabilities.isMobile && item) {
          gsap.to(el, {
            y: item.parallaxSpeed,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.isMobile, capabilities.prefersReducedMotion]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF0D2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-[#542516]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87942]">
              Inside The BrewHouse
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-[-0.02em] text-[#351208] sm:text-5xl md:text-6xl">
              MOMENTS IN EVERY POUR
            </h2>
          </div>
          <p className="max-w-sm font-serif text-xl italic leading-relaxed text-[#542516]/90">
            Latte art, slow pour extractions, single-origin roasts, artisanal pastries, and our evening bar.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:auto-rows-[250px] md:grid-cols-12 md:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setActiveItem(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-[24px] bg-[#351208] text-left shadow-[0_16px_40px_rgba(53,18,8,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B87942] ${item.spanClass} ${item.aspectClass}`}
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.category}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0903]/80 via-[#351208]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#FFF0D2]/18 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF0D2] backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#FFF9EE]">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0D2]/90 text-[#351208] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0803]/85 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-[#351208] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#351208]/80 text-[#FFF0D2] hover:bg-[#542516]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] w-full object-cover"
              />
              <div className="flex items-center justify-between px-6 py-4 text-[#FFF9EE]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B87942]">
                    {activeItem.category}
                  </p>
                  <h3 className="font-display text-2xl font-bold">{activeItem.title}</h3>
                </div>
                <span className="font-serif text-sm italic text-[#EAD0B2]">
                  The BrewHouse Collection
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
