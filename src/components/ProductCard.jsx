import { motion } from 'framer-motion';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { buildWhatsappUrl, calcMonthlyEmi, formatINR } from '../data/whatsapp';

export function ProductCard({ product, index, onViewDetails, onAddToCart }) {
  const savings = product.mrp > product.price ? product.mrp - product.price : 0;
  const waHref = buildWhatsappUrl(
    `Hello Konark Electronics (Kapra), I would like the best showroom offer and EMI details for ${product.name} (${formatINR(product.price)}).`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min((index % 3) * 0.07, 0.2), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_6px_24px_rgba(11,20,55,0.04)] transition-shadow duration-300 hover:border-[#1428A0]/25 hover:shadow-[0_24px_48px_rgba(11,20,55,0.1)]"
    >
      {/* Product Photo Container (object-fit: contain preserves true proportions) */}
      <div
        onClick={() => onViewDetails(product)}
        className={`relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl ${
          product.isDarkStage ? 'bg-[#090D1A]' : 'bg-[#F4F6FA]'
        }`}
      >
        <span
          className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[10.5px] font-bold tracking-wider uppercase shadow-sm ${
            product.isDeal
              ? 'bg-gradient-to-tr from-[#D90813] to-[#E63F00] text-white'
              : product.isDarkStage
              ? 'border border-white/15 bg-black/55 text-white backdrop-blur-md'
              : 'bg-[#0B1437] text-white'
          }`}
        >
          {product.badge}
        </span>

        <img
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Info Body */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="text-[11px] font-bold tracking-wider text-[#1428A0] uppercase">
          {product.category}
        </div>
        <h3 className="mt-1 font-display text-lg font-bold text-[#0B1020]">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-500">
          {product.summary}
        </p>

        {/* Editable Price Placeholder + EMI */}
        <div className="mt-4 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="tabular-nums font-display text-xl font-extrabold text-[#0B1020]">
              {formatINR(product.price)}
            </span>
            {savings > 0 && (
              <>
                <span className="tabular-nums text-xs text-slate-400 line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="tabular-nums rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-[#C80A14]">
                  Save {formatINR(savings)}
                </span>
              </>
            )}
          </div>
          <div className="tabular-nums mt-0.5 text-xs font-semibold text-emerald-700">
            No-Cost EMI from {formatINR(calcMonthlyEmi(product.price))}/mo
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onViewDetails(product)}
            className="rounded-full border border-slate-300 bg-white px-3 py-2.5 font-display text-xs font-bold text-[#0B1020] transition hover:border-[#0B1020] hover:bg-slate-50"
          >
            View Details
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onAddToCart(product, 0)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B1437] px-3 py-2.5 font-display text-xs font-bold text-white transition hover:bg-[#1428A0]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add to Cart</span>
          </motion.button>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50/70 py-2 font-display text-xs font-bold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </motion.article>
  );
}
