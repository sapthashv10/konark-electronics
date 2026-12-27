import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsappUrl, calcMonthlyEmi, formatINR } from '../data/whatsapp';

export function CartDrawer({
  isOpen,
  cart,
  subtotal,
  hasDynamicApi,
  onClose,
  onUpdateQty,
  onRemove,
  showToast
}) {
  const [orderNotice, setOrderNotice] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function buildOrderText(refId) {
    const lines = [
      'Hello Konark Electronics (Samsung Digital Plaza, Kapra),',
      refId ? `Order Inquiry Ref: ${refId}` : '',
      'I would like to confirm stock availability, showroom offers & 0% EMI for:',
      ''
    ].filter((l, i) => !(i === 1 && !refId));

    cart.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.name} (${item.variantLabel}) × ${item.qty} = ${formatINR(item.price * item.qty)} [${formatINR(item.price)}/unit]`
      );
    });
    lines.push('');
    lines.push(`Estimated Subtotal: ${formatINR(subtotal)}`);
    lines.push('Showroom: H NO: 244, Nagram X Roads, Kapra - 500083');
    return lines.join('\n');
  }

  async function handleWhatsappOrder() {
    if (cart.length === 0) return;

    if (!hasDynamicApi) {
      const url = buildWhatsappUrl(buildOrderText());
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp order enquiry...');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((item) => ({
            id: item.id,
            variantLabel: item.variantLabel,
            qty: item.qty
          }))
        })
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setOrderNotice({
          orderId: json.orderId,
          subtotal: json.formattedSubtotal,
          whatsappUrl: json.whatsappUrl
        });
        window.open(json.whatsappUrl, '_blank', 'noopener,noreferrer');
        showToast(`Order ${json.orderId} verified`);
        return;
      }
    } catch {
      /* Fallback to local WhatsApp link */
    } finally {
      setSubmitting(false);
    }

    window.open(buildWhatsappUrl(buildOrderText()), '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp order enquiry...');
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#060914]/60 backdrop-blur-sm"
          />
          <motion.aside
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0B1020]">
                  Your Showroom Cart
                </h3>
                <p className="text-xs text-slate-500">
                  Konark Electronics · Authorised Samsung Plaza
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping cart"
                className="rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
                  <ShoppingBag className="h-12 w-12 text-slate-300" />
                  <p className="mt-3 font-display text-base font-bold text-[#0B1020]">
                    Your showroom cart is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed">
                    Add Samsung Galaxy smartphones, Neo QLED TVs, or Bespoke appliances to calculate EMI and send a showroom enquiry on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-4 rounded-full bg-[#0B1437] px-5 py-2.5 font-display text-xs font-bold text-white"
                  >
                    Explore Flagship Products
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.variantLabel}`}
                    className="grid grid-cols-[76px_1fr] gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F7F8FA] p-3.5"
                  >
                    <div
                      className={`aspect-[4/3] w-full overflow-hidden rounded-xl ${
                        item.isDarkStage ? 'bg-[#090D1A]' : 'bg-white'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate font-display text-sm font-bold text-[#0B1020]">
                            {item.name}
                          </div>
                          <div className="truncate text-xs text-slate-500">{item.variantLabel}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(idx)}
                          aria-label={`Remove ${item.name}`}
                          className="text-slate-400 transition hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-slate-300 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-slate-700 hover:text-[#1428A0]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums min-w-6 text-center text-xs font-bold text-[#0B1020]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-slate-700 hover:text-[#1428A0]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="tabular-nums font-display text-sm font-extrabold text-[#0B1020]">
                          {formatINR(item.price * item.qty)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="space-y-3 border-t border-slate-200 bg-[#FAFAFC] px-6 py-5">
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Free Express Delivery across Kapra &amp; Greater Hyderabad</span>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-slate-600">Estimated Subtotal</span>
                  <span className="tabular-nums font-display text-2xl font-extrabold text-[#0B1020]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="tabular-nums text-right text-xs font-semibold text-emerald-700">
                  Est. No-Cost EMI from {formatINR(calcMonthlyEmi(subtotal))}/mo (0% Down Payment available)
                </div>

                {/* Transparent Payment Integration Notice (No Fake Checkout) */}
                <div className="flex items-start gap-2 rounded-xl border border-blue-200/80 bg-[#EEF1FC] p-3 text-[11.5px] leading-relaxed text-[#0B1437]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1428A0]" />
                  <span>
                    <strong>Payment Gateway Integration Notice:</strong> Real online card/UPI payment processing (e.g., Razorpay / PayU / Pine Labs PG) would connect at this step. Currently, stock &amp; GST billing are confirmed directly with our Kapra Showroom Desk via WhatsApp or in-store.
                  </span>
                </div>

                {orderNotice && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
                    Order Inquiry <strong>{orderNotice.orderId}</strong> verified ({orderNotice.subtotal}).{' '}
                    <a
                      href={orderNotice.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline"
                    >
                      Open WhatsApp ↗
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleWhatsappOrder}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-tr from-[#D90813] to-[#E63F00] py-3.5 font-display text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire &amp; Confirm Order on WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
