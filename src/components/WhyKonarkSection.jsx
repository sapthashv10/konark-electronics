import { motion } from 'framer-motion';
import { Award, CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/catalog';

const DEALER_PILLARS = [
  '100% Factory-Sealed Units Sourced Direct from Samsung India',
  'Full GST Input Tax Invoice & Pan-India Official Manufacturer Warranty',
  'Live Side-by-Side Comparison Across Smartphones, 8K TVs & Bespoke',
  'Same-Day Dispatch Across Kapra, ECIL, Sainikpuri & Greater Hyderabad'
];

export function WhyKonarkSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Official Leadership & Authorised Dealer Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#070A15] via-[#0D1430] to-[#11172A] p-7 text-white shadow-2xl sm:p-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(20,40,160,0.4)_0%,transparent_70%)] blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.28)_0%,transparent_70%)] blur-2xl" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Seal & Pillars */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-[#FFD5C4] uppercase">
                <Award className="h-4 w-4 text-[#FF6B3D]" />
                <span>Why Choose Konark Electronics</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                {SHOWROOM_INFO.authorization}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Konark Electronics brings Samsung&apos;s global flagship showcase directly to Nagram X Roads, Kapra. Backed by transparent showroom pricing, certified Samsung specialists, and dedicated post-purchase support, every customer receives genuine dealership assurance.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DEALER_PILLARS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs font-medium text-slate-200 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Managing Director Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-lg">
                <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-slate-300 uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#FF6B3D]" />
                  <span>Leadership &amp; Official Seal</span>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#E50914] to-[#FF4500] font-display text-lg font-extrabold text-white shadow-lg">
                    UR
                  </div>
                  <div>
                    <div className="font-display text-xl font-extrabold text-white">
                      {SHOWROOM_INFO.managingDirector}
                    </div>
                    <div className="text-sm font-semibold text-[#FFB599]">
                      Managing Director · Konark Electronics
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-black/30 p-4 text-xs leading-relaxed text-slate-300">
                  &ldquo;Our commitment in Kapra and Medchal-Malkajgiri is simple: 100% genuine Samsung India products, fair transparent pricing, and personal accountability on every delivery.&rdquo;
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={SHOWROOM_INFO.primaryTelHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 font-display text-xs font-bold text-[#0B1020] transition hover:bg-slate-100"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{SHOWROOM_INFO.primaryMobile}</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 px-4 py-2.5 font-display text-xs font-bold text-white transition hover:bg-white/10"
                  >
                    Showroom Map
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
