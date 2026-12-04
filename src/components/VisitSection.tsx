import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Clock, Compass, Mail, MapPin, Phone } from 'lucide-react';

interface VisitSectionProps {
  onReserveClick: () => void;
}

export function VisitSection({ onReserveClick }: VisitSectionProps) {
  const [mapNoteVisible, setMapNoteVisible] = useState(false);

  return (
    <footer
      id="visit"
      className="relative overflow-hidden bg-[#351208] pt-24 pb-12 text-[#FFF9EE]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Location, Hours & Contact Placeholders */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87942]">
              Visit The Roastery
            </p>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-[-0.02em] text-[#FFF0D2] sm:text-5xl">
              VISIT US
            </h2>
            <p className="mt-4 max-w-md font-serif text-xl italic leading-relaxed text-[#EAD0B2]">
              Step inside for freshly roasted aromas, slow pour-overs, and warm conversations.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#EAD0B2]/15 pt-7">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#542516] text-[#FFF0D2]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87942]">
                    Café Location
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF9EE]/90">
                    [Café Street Address &amp; Neighborhood — Location Placeholder]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#542516] text-[#FFF0D2]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87942]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm text-[#FFF9EE]/90">
                    [Opening Hours Placeholder — e.g. Mon–Sun, Morning to Late Evening]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#542516] text-[#FFF0D2]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B87942]">
                    Contact Information
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#FFF9EE]/90">
                    <span>[Phone Placeholder]</span>
                    <span className="inline-flex items-center gap-1.5 text-[#EAD0B2]">
                      <Mail className="h-3.5 w-3.5" />
                      [Email Placeholder]
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onReserveClick}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FFF0D2] px-7 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#351208] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#EAD0B2]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Reserve a Table</span>
              </motion.button>
            </div>
          </div>

          {/* Right: Google Maps Integration Placeholder */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#EAD0B2]/15 bg-[#2A0E06] p-6 shadow-2xl">
              {/* Stylized Warm Map Grid Background */}
              <svg
                viewBox="0 0 600 420"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#B87942" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="600" height="420" fill="url(#mapgrid)" />
                <path
                  d="M -20 260 Q 190 210 340 250 T 640 160"
                  fill="none"
                  stroke="#EAD0B2"
                  strokeWidth="6"
                  strokeOpacity="0.35"
                />
                <path
                  d="M 180 -10 Q 250 180 220 430"
                  fill="none"
                  stroke="#B87942"
                  strokeWidth="4"
                  strokeOpacity="0.45"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-[#EAD0B2]/25 bg-[#351208]/85 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAD0B2]">
                  Google Maps Integration Placeholder
                </span>
                <Compass className="h-5 w-5 text-[#B87942]" />
              </div>

              {/* Center Interactive Pin */}
              <div className="relative z-10 my-8 flex flex-col items-center text-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setMapNoteVisible((v) => !v)}
                  className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-4 border-[#FFF0D2]/30 bg-[#B87942] text-[#FFF9EE] shadow-[0_0_35px_rgba(184,121,66,0.65)]"
                  aria-label="Inspect map placeholder pin"
                >
                  <MapPin className="h-7 w-7" />
                </motion.button>
                <p className="mt-4 font-display text-lg font-bold text-[#FFF0D2]">
                  The BrewHouse – Café &amp; Roastery
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#EAD0B2]/80">
                  {mapNoteVisible
                    ? 'Connect your Google Maps Embed URL or Maps JavaScript API key here to render live interactive directions.'
                    : 'Click the location pin to view Google Maps embed setup details.'}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-[#EAD0B2]/12 pt-4 text-xs text-[#EAD0B2]/75">
                <span>Interactive Map Frame Ready</span>
                <span className="font-semibold text-[#FFF0D2]">Embed / API Slot</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#EAD0B2]/15 pt-8 text-xs text-[#EAD0B2]/70 sm:flex-row">
          <p className="font-display font-bold tracking-wide text-[#FFF0D2]">
            The BrewHouse — Café &amp; Roastery
          </p>
          <p>Crafted with single-origin care • All contact details are placeholders</p>
        </div>
      </div>
    </footer>
  );
}
