import { motion } from 'framer-motion';
import { BadgePercent, CreditCard, RefreshCw, Truck } from 'lucide-react';
import { EXCLUSIVE_OFFERS } from '../data/catalog';
import { buildWhatsappUrl } from '../data/whatsapp';

const ICONS = [CreditCard, BadgePercent, RefreshCw, Truck];

export function ExclusiveOffers() {
  return (
    <section id="offers" className="bg-[#F6F7FA] py-16 sm:py-20">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold tracking-widest text-[#C80A14] uppercase">
              Exclusive Showroom Offers
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1020] sm:text-4xl">
              Kapra Digital Plaza Privilege Deals
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Unlock zero-down-payment EMI, instant bank cashback, and maximum device exchange value when you shop at Konark Electronics.
            </p>
          </div>

          <a
            href={buildWhatsappUrl('Hello Konark Electronics, please share today’s bank cashback & showroom offers.')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-tr from-[#D90813] to-[#E63F00] px-6 py-3 font-display text-xs font-bold text-white shadow-md transition hover:brightness-110"
          >
            Claim Today&apos;s Offer on WhatsApp
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXCLUSIVE_OFFERS.map((offer, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1FC] text-[#1428A0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold text-[#C80A14]">
                      {offer.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B1020]">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{offer.desc}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-bold text-[#1428A0]">
                  {offer.highlight}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
