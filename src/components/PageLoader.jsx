import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KonarkLogo } from './KonarkLogo';

export function PageLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 680);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060914] text-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative rounded-2xl border border-white/15 bg-white/5 p-4 shadow-2xl backdrop-blur-md">
              <KonarkLogo className="h-14 w-14" />
            </div>
            <div className="text-center">
              <div className="font-display text-sm font-bold tracking-[0.22em] text-white uppercase">
                Konark Electronics
              </div>
              <div className="mt-1 text-xs font-medium tracking-wider text-slate-400">
                Samsung Digital Plaza · Kapra
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
