import { motion } from 'framer-motion';

const METRICS = [
  { value: '10,000+', label: 'Happy Customers', sub: 'Across Kapra, ECIL & Hyderabad' },
  { value: '500+', label: 'Samsung Models', sub: 'Mobiles, QLED TVs & Bespoke', accent: false },
  { value: '100%', label: 'Genuine Warranty', sub: 'Official Samsung India GST Billing', accent: true },
  { value: '0%', label: 'Down Payment EMI', sub: 'Bajaj Finserv & Instant Cashback', accent: false }
];

export function TrustMetrics() {
  return (
    <section className="border-b border-slate-200 bg-white" aria-label="Showroom Trust Highlights">
      <div className="mx-auto grid max-w-[1340px] grid-cols-2 divide-y divide-slate-200/80 md:grid-cols-4 md:divide-x md:divide-y-0">
        {METRICS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="flex flex-col items-center justify-center px-4 py-7 text-center"
          >
            <div
              className={`tabular-nums font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
                item.accent
                  ? 'bg-gradient-to-r from-[#E50914] to-[#FF4500] bg-clip-text text-transparent'
                  : 'text-[#0B1437]'
              }`}
            >
              {item.value}
            </div>
            <div className="mt-1 font-display text-sm font-bold text-[#111318]">{item.label}</div>
            <div className="mt-0.5 text-xs text-slate-500">{item.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
