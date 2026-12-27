import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import { buildWhatsappUrl, calcMonthlyEmi, formatINR } from '../data/whatsapp';

export function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setVariantIdx(0);
    setActiveImageIdx(0);
  }, [product]);

  if (!product) return null;

  const variants = product.variants || [{ label: 'Standard', price: product.price, mrp: product.mrp }];
  const activeVariant = variants[variantIdx] || variants[0];
  const savings = activeVariant.mrp > activeVariant.price ? activeVariant.mrp - activeVariant.price : 0;
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImg = gallery[activeImageIdx] || gallery[0];

  const waHref = buildWhatsappUrl(
    `Hello Konark Electronics (Kapra), I want the best showroom offer and EMI details for ${product.name} (${activeVariant.label}) listed at ${formatINR(activeVariant.price)}.`
  );

  return (
    <AnimatePresence>
      <motion.div
        key="detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#060914]/65 p-3 backdrop-blur-md sm:p-6"
      >
        <motion.div
          key="detail-dialog"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-4 top-4 z-10 rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
            {/* Interactive Product Image Gallery */}
            <div className="md:col-span-5">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border ${
                  product.isDarkStage ? 'border-slate-800 bg-[#090D1A]' : 'border-slate-200 bg-[#F4F6FA]'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImg}
                    src={currentImg}
                    alt={`${product.name} view ${activeImageIdx + 1}`}
                    initial={{ opacity: 0.3, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.22 }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>
              </div>

              {gallery.length > 1 && (
                <div className="mt-3 flex items-center gap-2.5">
                  {gallery.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-16 w-20 overflow-hidden rounded-xl border-2 transition ${
                        idx === activeImageIdx
                          ? 'border-[#1428A0] shadow-sm'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      } ${product.isDarkStage ? 'bg-[#090D1A]' : 'bg-[#F4F6FA]'}`}
                    >
                      <img src={src} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                  <span className="ml-auto text-[11px] font-semibold text-slate-400">
                    {activeImageIdx === 0 ? 'Studio View' : 'Hardware Close-up'}
                  </span>
                </div>
              )}
            </div>

            {/* Product Info & Specs */}
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <span className="rounded-full bg-[#0B1437] px-3 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase">
                  {product.badge}
                </span>
                <span className="text-xs font-bold tracking-wider text-[#1428A0] uppercase">
                  {product.category}
                </span>
              </div>

              <h3 id="detail-modal-title" className="mt-2 font-display text-2xl font-extrabold text-[#0B1020] sm:text-3xl">
                {product.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                <span className="tabular-nums font-display text-2xl font-extrabold text-[#0B1020]">
                  {formatINR(activeVariant.price)}
                </span>
                {savings > 0 && (
                  <>
                    <span className="tabular-nums text-sm text-slate-400 line-through">
                      {formatINR(activeVariant.mrp)}
                    </span>
                    <span className="tabular-nums rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-[#C80A14]">
                      Save {formatINR(savings)}
                    </span>
                  </>
                )}
              </div>
              <div className="tabular-nums mt-1 text-xs font-semibold text-emerald-700">
                No-Cost EMI from {formatINR(calcMonthlyEmi(activeVariant.price))}/mo · 0% Down Payment available at Kapra
              </div>

              {/* Variants */}
              <div className="mt-5">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Select Configuration
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                        idx === variantIdx
                          ? 'border-[#1428A0] bg-[#EEF1FC] text-[#1428A0]'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specifications Table */}
              {product.specs && (
                <div className="mt-5 divide-y divide-slate-200/70 rounded-2xl bg-[#F6F7FA] p-4 text-xs sm:text-[13px]">
                  <div className="grid grid-cols-[120px_1fr] gap-2 pb-2">
                    <span className="font-bold text-slate-500">Display / Size</span>
                    <span className="font-semibold text-[#0B1020]">{product.specs.display}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-2 py-2">
                    <span className="font-bold text-slate-500">Processor / Tech</span>
                    <span className="font-semibold text-[#0B1020]">{product.specs.processor}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-2 py-2">
                    <span className="font-bold text-slate-500">Key Feature</span>
                    <span className="font-semibold text-[#0B1020]">{product.specs.feature}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-2 py-2">
                    <span className="font-bold text-slate-500">Warranty</span>
                    <span className="font-semibold text-[#0B1020]">{product.specs.warranty}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] gap-2 pt-2">
                    <span className="font-bold text-slate-500">In the Box</span>
                    <span className="font-semibold text-[#0B1020]">{product.specs.box}</span>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onAddToCart(product, variantIdx)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B1437] px-6 py-3 font-display text-sm font-bold text-white transition hover:bg-[#1428A0]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-tr from-[#D90813] to-[#E63F00] px-6 py-3 font-display text-sm font-bold text-white shadow-md transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
