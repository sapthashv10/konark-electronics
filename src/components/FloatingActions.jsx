import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/catalog';
import { buildWhatsappUrl } from '../data/whatsapp';

export function FloatingActions({ suppressed }) {
  if (suppressed) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5">
      <motion.a
        href={SHOWROOM_INFO.primaryTelHref}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-label={`Call Konark Electronics at ${SHOWROOM_INFO.primaryMobile}`}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1437] px-3.5 py-2.5 font-display text-xs font-bold text-white shadow-xl transition hover:bg-[#1428A0]"
      >
        <Phone className="h-4 w-4" />
        <span className="tabular-nums hidden sm:inline">{SHOWROOM_INFO.primaryMobile}</span>
      </motion.a>

      <motion.a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Chat with Konark Electronics on WhatsApp"
        className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-[#169C49] to-[#128C7E] px-4 py-3 font-display text-xs font-bold text-white shadow-[0_14px_30px_rgba(18,140,126,0.38)] sm:text-[13px]"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-400/30" />
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp Showroom</span>
      </motion.a>
    </div>
  );
}
