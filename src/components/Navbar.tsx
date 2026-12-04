import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/cafeData';

interface NavbarProps {
  onNavigate: (href: string) => void;
  onReserveClick: () => void;
}

export function Navbar({ onNavigate, onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#542516]/12 bg-[#FFF0D2]/92 py-3.5 shadow-[0_10px_35px_rgba(53,18,8,0.08)] backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#351208] text-[#FFF0D2] transition-transform duration-300 group-hover:scale-105">
            <Coffee className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <div className="leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#351208] md:text-xl">
              The BrewHouse
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#542516]/75">
              Café &amp; Roastery
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`relative text-sm font-semibold tracking-wide transition-colors duration-300 ${
                scrolled
                  ? 'text-[#351208]/85 hover:text-[#351208]'
                  : 'text-[#351208]/90 hover:text-[#542516] lg:text-[#351208]'
              } after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#B87942] after:transition-all after:duration-300 hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onReserveClick}
            className="hidden cursor-pointer rounded-full bg-[#351208] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFF9EE] shadow-[0_8px_20px_rgba(53,18,8,0.2)] transition-colors hover:bg-[#542516] md:inline-flex"
          >
            Reserve a Table
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#542516]/20 bg-[#FFF9EE]/80 text-[#351208] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#542516]/15 bg-[#FFF0D2]/98 px-6 pb-6 pt-3 backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="border-b border-[#542516]/10 py-2.5 text-base font-semibold text-[#351208]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReserveClick();
                }}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#351208] py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#FFF9EE]"
              >
                Reserve a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
