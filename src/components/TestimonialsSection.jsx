import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  return (
    <section className="border-t border-slate-100 bg-[#F6F7FA] py-16 sm:py-20">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-xs font-bold tracking-widest text-[#1428A0] uppercase">
            Customer Testimonials
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1020] sm:text-4xl">
            Trusted by 10,000+ Families Across Hyderabad
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-300" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 border-t border-slate-100 pt-4">
                <div className="font-display text-sm font-bold text-[#0B1020]">{item.name}</div>
                <div className="text-xs text-slate-500">{item.location}</div>
                <div className="mt-1 text-[11px] font-bold text-[#1428A0]">
                  Purchased: {item.product}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
