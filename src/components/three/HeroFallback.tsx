import { motion } from 'framer-motion';

/**
 * High-craft 2.5D parallax fallback used when WebGL is unavailable.
 */
export function HeroFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 6, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex items-center justify-center"
      >
        <div className="absolute -inset-8 rounded-full bg-[#B87942]/20 blur-3xl" />
        <img
          src="/images/menu-iced-coffee.jpg"
          alt="Iced Coffee on wooden coaster with floating coffee beans"
          className="product-emerge-mask relative z-10 h-[380px] w-[380px] object-contain drop-shadow-[0_28px_40px_rgba(26,7,2,0.55)] md:h-[500px] md:w-[500px]"
        />
      </motion.div>
    </div>
  );
}
