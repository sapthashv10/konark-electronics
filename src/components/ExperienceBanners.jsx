import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function ParallaxLifestyleBanner({
  id,
  eyebrow,
  title,
  description,
  ctaLabel,
  imageSrc,
  imageAlt,
  dark = true,
  reverse = false,
  onAction
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <section
      id={id}
      ref={ref}
      className={`overflow-hidden py-16 sm:py-20 ${
        dark ? 'bg-[#070A15] text-white' : 'bg-white text-[#0B1020]'
      }`}
    >
      <div className="mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}
        >
          <div
            className={`text-xs font-bold tracking-widest uppercase ${
              dark ? 'text-[#FF8A5C]' : 'text-[#1428A0]'
            }`}
          >
            {eyebrow}
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            {title}
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed ${
              dark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {description}
          </p>
          <motion.button
            type="button"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            onClick={onAction}
            className={`mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold shadow-md transition ${
              dark
                ? 'bg-white text-[#0B1020] hover:bg-slate-100'
                : 'bg-[#0B1437] text-white hover:bg-[#1428A0]'
            }`}
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.div>

        <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className={`group relative aspect-[16/9] w-full overflow-hidden rounded-3xl border shadow-2xl ${
              dark ? 'border-white/15 bg-[#0D1224]' : 'border-slate-200 bg-slate-100'
            }`}
          >
            <motion.img
              style={{ y: imgY, scale: 1.08 }}
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceBanners({ onSelectCategory }) {
  function jumpToCategory(cat) {
    onSelectCategory(cat);
    const el = document.getElementById('showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      {/* 1. Samsung Galaxy Experience */}
      <ParallaxLifestyleBanner
        id="galaxy-experience"
        eyebrow="Samsung Galaxy Experience"
        title="Titanium Craftsmanship Meets Next-Gen Galaxy AI"
        description="Experience the Galaxy S26 Ultra 200MP Quad Telephoto, built-in S Pen precision, and ultra-thin Galaxy Z Fold7 & Z Flip7 foldables hands-on at our Kapra Digital Plaza."
        ctaLabel="Explore Galaxy Smartphones"
        imageSrc="./images/banners/galaxy-experience.webp"
        imageAlt="Samsung Galaxy S26 Ultra titanium flagship lifestyle experience"
        dark={true}
        reverse={false}
        onAction={() => jumpToCategory('Smartphones')}
      />

      {/* 2. Samsung TV Experience — Full-Bleed Lifestyle Banner */}
      <section className="relative overflow-hidden bg-[#05070E] py-20 text-white sm:py-28">
        <img
          src="./images/banners/tv-experience.webp"
          alt="Samsung Neo QLED 8K Television inside modern luxury living room"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070E]/95 via-[#05070E]/75 to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold tracking-widest text-cyan-300 uppercase backdrop-blur-md">
              Samsung TV Experience · Live 8K Demo Zone
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              Cinema-Grade Neo QLED 8K &amp; Glare-Free OLED
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Compare Samsung Neo QLED 8K QN990F, Pantone-validated OLED S95F panels, and Q-Series 11.1.4ch Dolby Atmos soundbars live in our dedicated Kapra acoustic theater room.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => jumpToCategory('Television')}
                className="rounded-full bg-white px-7 py-3.5 font-display text-sm font-bold text-[#0B1020] shadow-lg transition hover:bg-slate-100"
              >
                Explore Televisions
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('Audio')}
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3.5 font-display text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Explore Soundbars &amp; Audio
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Bespoke Home Appliances */}
      <ParallaxLifestyleBanner
        id="bespoke-appliances"
        eyebrow="Bespoke Home Appliances"
        title="Intelligent Living Tailored for Modern Hyderabad Homes"
        description="From Bespoke AI Family Hub refrigerators with AI Vision Inside to SmartThings EcoBubble 12 kg washers and WindFree 5-Star inverter cooling — discover built-to-last luxury."
        ctaLabel="Explore Bespoke Appliances"
        imageSrc="./images/banners/bespoke-kitchen.webp"
        imageAlt="Samsung Bespoke AI Family Hub refrigerator in sunlit modern oak kitchen"
        dark={false}
        reverse={true}
        onAction={() => jumpToCategory('Refrigerators')}
      />
    </>
  );
}
