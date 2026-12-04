import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Coffee, Sparkles, X } from 'lucide-react';
import { MenuProduct } from '../data/cafeData';

interface OrderModalProps {
  product: MenuProduct | null;
  onClose: () => void;
}

export function OrderModal({ product, onClose }: OrderModalProps) {
  const [size, setSize] = useState<'Regular' | 'Large'>('Regular');
  const [iceLevel, setIceLevel] = useState<'Classic' | 'Light Ice'>('Classic');
  const [submitted, setSubmitted] = useState(false);

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D0904]/75 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#542516]/20 bg-[#FFF9EE] p-7 text-[#351208] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order modal"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#EAD0B2]/50 text-[#351208] hover:bg-[#EAD0B2]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#542516]" />
                <h3 className="mt-4 font-display text-2xl font-extrabold">
                  Order Sent to the Bar
                </h3>
                <p className="mt-2 text-sm text-[#542516]/85">
                  Your {size} <span className="font-semibold">{product.name}</span> ({product.price}) is queued for fresh preparation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-6 cursor-pointer rounded-full bg-[#351208] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FFF0D2]"
                >
                  Back to Café
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm}>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B87942]">
                  <Coffee className="h-3.5 w-3.5" />
                  <span>BrewHouse Express Order</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-black">{product.name}</h3>
                  <span className="rounded-full bg-[#351208] px-3.5 py-1 font-display text-sm font-extrabold text-[#FFF0D2]">
                    {product.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#542516]/85">{product.notes}</p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-[#542516]">
                      Cup Size
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {(['Regular', 'Large'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSize(opt)}
                          className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                            size === opt
                              ? 'border-[#351208] bg-[#351208] text-[#FFF0D2]'
                              : 'border-[#542516]/20 bg-[#FFF0D2]/60 text-[#351208]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-[#542516]">
                      Serving Preference
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {(['Classic', 'Light Ice'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setIceLevel(opt)}
                          className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                            iceLevel === opt
                              ? 'border-[#351208] bg-[#351208] text-[#FFF0D2]'
                              : 'border-[#542516]/20 bg-[#FFF0D2]/60 text-[#351208]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full cursor-pointer rounded-full bg-[#351208] py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFF0D2] transition-colors hover:bg-[#542516]"
                >
                  Confirm Order • {product.price}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [guests, setGuests] = useState('2 Guests');
  const [slot, setSlot] = useState('Morning • 10:30 AM');
  const [name, setName] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D0904]/75 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#542516]/20 bg-[#FFF9EE] p-7 text-[#351208] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reservation modal"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#EAD0B2]/50 text-[#351208] hover:bg-[#EAD0B2]"
            >
              <X className="h-4 w-4" />
            </button>

            {confirmed ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#542516]" />
                <h3 className="mt-4 font-display text-2xl font-extrabold">
                  Table Request Received
                </h3>
                <p className="mt-2 text-sm text-[#542516]/85">
                  Reserved for <span className="font-semibold">{name || 'Guest'}</span> ({guests}) • {slot}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(false);
                    onClose();
                  }}
                  className="mt-6 cursor-pointer rounded-full bg-[#351208] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FFF0D2]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B87942]">
                  The BrewHouse Seating
                </p>
                <h3 className="mt-1 font-display text-2xl font-black">
                  Reserve a Table
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-bold uppercase tracking-[0.16em] text-[#542516]"
                    >
                      Your Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-xl border border-[#542516]/25 bg-[#FFF0D2]/50 px-4 py-2.5 text-sm text-[#351208] placeholder:text-[#542516]/45 focus:border-[#351208] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="guest-count"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-[#542516]"
                      >
                        Party Size
                      </label>
                      <select
                        id="guest-count"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#542516]/25 bg-[#FFF0D2]/50 px-3 py-2.5 text-sm text-[#351208] focus:border-[#351208] focus:outline-none"
                      >
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="time-slot"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-[#542516]"
                      >
                        Time Slot
                      </label>
                      <select
                        id="time-slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#542516]/25 bg-[#FFF0D2]/50 px-3 py-2.5 text-sm text-[#351208] focus:border-[#351208] focus:outline-none"
                      >
                        <option>Morning • 10:30 AM</option>
                        <option>Afternoon • 02:00 PM</option>
                        <option>Evening • 06:30 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full cursor-pointer rounded-full bg-[#351208] py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFF0D2] transition-colors hover:bg-[#542516]"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SpecialsModalProps {
  open: boolean;
  onClose: () => void;
  onOrderFrappe: () => void;
}

export function SpecialsModal({ open, onClose, onOrderFrappe }: SpecialsModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D0904]/80 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-[#EAD0B2]/20 bg-[#351208] p-7 text-[#FFF9EE] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specials drawer"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#542516] text-[#FFF0D2] hover:bg-[#B87942]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B87942]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Roaster&apos;s Limited Flight</span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-black text-[#FFF0D2]">
              BREWED DIFFERENTLY
            </h3>

            <div className="mt-5 space-y-4">
              {[
                {
                  title: 'Double-Dark Chocolate Coffee Frappe',
                  price: '₹260',
                  desc: 'Single-origin espresso blended with 70% ganache, toasted cacao nibs, whipped cream, and salted caramel.',
                },
                {
                  title: 'Smoked Caramel Cold Brew Tonic',
                  price: '₹210',
                  desc: '18-hour cold steep layered with botanical tonic, orange oil, and burnt caramel mist.',
                },
                {
                  title: 'Velvet Hazelnut Cortado',
                  price: '₹195',
                  desc: 'Equal parts ristretto and roasted Piedmont hazelnut microfoam dusted with espresso sugar.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#EAD0B2]/15 bg-[#542516]/45 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="font-display text-base font-bold text-[#FFF0D2]">
                      {item.title}
                    </h4>
                    <span className="font-display text-sm font-extrabold text-[#B87942]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#EAD0B2]/85">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderFrappe();
              }}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#FFF0D2] py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#351208] hover:bg-[#EAD0B2]"
            >
              Order Signature Chocolate Frappe • ₹260
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
