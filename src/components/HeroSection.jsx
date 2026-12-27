import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/catalog';
import { formatINR } from '../data/whatsapp';

export function HeroSection({ flagshipProduct, onExplore, onQuickView }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="bg-showroom-mesh relative overflow-hidden text-white"
    >
      {/* Animated Ambient Lighting Orbs */}
      <motion.div
        animate={{ opacity: [0.35, 0.58, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(20,40,160,0.45)_0%,transparent_68%)] blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: [0.16, 0.32, 0.16], scale: [1.05, 0.96, 1.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,69,0,0.25)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Copy Column */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-slate-200 uppercase backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B3D]" />
            <span>{SHOWROOM_INFO.authorization}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[58px]"
          >
            Discover the Future of Samsung Innovation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Experience premium Samsung technology at Konark Electronics, Kapra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              100% Genuine Warranty
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              0% Down Payment EMI
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              Live Demo at Nagram X Roads
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#showcase"
              onClick={onExplore}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-display text-sm font-bold text-[#0B1020] shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition hover:bg-slate-100"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 font-display text-sm font-bold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/15"
            >
              <MapPin className="h-4 w-4 text-[#FF6B3D]" />
              <span>Visit Our Showroom</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Flagship Smartphone Floating Stage */}
        <motion.div
          style={{ y: parallaxY, scale: parallaxScale }}
          className="relative lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-[580px]"
          >
            {/* Floating animation wrapper */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#090D1A] shadow-[0_36px_80px_rgba(0,0,0,0.62)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="./images/products/galaxy-s26-ultra.webp"
                  alt="Samsung Galaxy S26 Ultra Flagship Smartphone at Konark Electronics Kapra"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060914]/90 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-[#FFB299] uppercase">
                    Flagship Highlight
                  </div>
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    {flagshipProduct?.name || 'Galaxy S26 Ultra'}
                  </div>
                  <div className="tabular-nums text-sm font-semibold text-slate-300">
                    Starting {formatINR(flagshipProduct?.price || 129999)}
                  </div>
                </div>
                {flagshipProduct && (
                  <button
                    type="button"
                    onClick={() => onQuickView(flagshipProduct)}
                    className="rounded-full border border-white/25 bg-white/15 px-4 py-2 font-display text-xs font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#0B1020]"
                  >
                    View Details
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
