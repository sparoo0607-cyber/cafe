import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { SpecialsSection } from './components/SpecialsSection';
import { GallerySection } from './components/GallerySection';
import { VisitSection } from './components/VisitSection';
import { OrderModal, ReservationModal, SpecialsModal } from './components/ActionModals';
import { MenuProduct } from './data/cafeData';
import { useCapabilities } from './hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

const HERO_ICED_COFFEE_PRODUCT: MenuProduct = {
  id: 'hero-iced-coffee',
  name: 'Iced Coffee (Campaign Classic)',
  price: '₹80',
  tagline: 'Cool • Bold • Refreshing',
  notes: 'Slow-steeped house cold brew poured over hand-cracked ice with chilled cream ribbons.',
  image: '/images/menu-iced-coffee.jpg',
  accentLabel: 'HERO SIGNATURE',
  parabolaVariant: 'right',
};

const SPECIAL_CHOCOLATE_FRAPPE: MenuProduct = {
  id: 'special-chocolate-frappe',
  name: 'Chocolate Coffee Frappe',
  price: '₹260',
  tagline: 'Belgian Cacao • Espresso • Caramel',
  notes: 'Double-dark 70% cacao ganache whipped with cold-extracted espresso, sweet cream, and salted caramel.',
  image: '/images/menu-mocha.jpg',
  accentLabel: 'BREWED DIFFERENTLY',
  parabolaVariant: 'right',
};

export function App() {
  const capabilities = useCapabilities();
  const lenisRef = useRef<Lenis | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<MenuProduct | null>(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [specialsOpen, setSpecialsOpen] = useState(false);

  // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (capabilities.prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [capabilities.prefersReducedMotion]);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!target) return;

      if (lenisRef.current && !capabilities.prefersReducedMotion) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 });
      } else {
        target.scrollIntoView({
          behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [capabilities.prefersReducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#FFF0D2] text-[#351208]">
      {/* Subtle organic editorial film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        onNavigate={handleNavigate}
        onReserveClick={() => setReservationOpen(true)}
      />

      <main>
        <HeroSection
          capabilities={capabilities}
          onOrderClick={() => setSelectedProduct(HERO_ICED_COFFEE_PRODUCT)}
          onExploreMenu={() => handleNavigate('#menu')}
        />

        <MenuSection
          capabilities={capabilities}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        <AboutSection capabilities={capabilities} />

        <SpecialsSection
          capabilities={capabilities}
          onExploreSpecials={() => setSpecialsOpen(true)}
        />

        <GallerySection capabilities={capabilities} />
      </main>

      <VisitSection onReserveClick={() => setReservationOpen(true)} />

      {/* Interactive Modals */}
      <OrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
      <SpecialsModal
        open={specialsOpen}
        onClose={() => setSpecialsOpen(false)}
        onOrderFrappe={() => setSelectedProduct(SPECIAL_CHOCOLATE_FRAPPE)}
      />
    </div>
  );
}

export default App;
