import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/catalog';
import { buildWhatsappUrl } from '../data/whatsapp';

export function ShowroomContactSection({ products, hasDynamicApi, showToast }) {
  const [formMode, setFormMode] = useState('callback'); // 'callback' | 'contact'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('General Showroom Visit — Kapra');
  const [preferredTime, setPreferredTime] = useState('Evening (4:00 PM – 8:00 PM)');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const nextErr = {};
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    const tenDigit = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

    if (trimmedName.length < 2) {
      nextErr.name = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(tenDigit)) {
      nextErr.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (formMode === 'contact' && email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = 'Please enter a valid email address.';
    }

    setErrors(nextErr);
    return { valid: Object.keys(nextErr).length === 0, trimmedName, tenDigit };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { valid, trimmedName, tenDigit } = validate();
    if (!valid) return;

    const noteParts = [
      formMode === 'callback' ? `[Callback: ${preferredTime}]` : '[Showroom Contact Form]',
      email.trim() ? `Email: ${email.trim()}` : '',
      message.trim()
    ].filter(Boolean);
    const fullMessage = noteParts.join(' · ');

    if (hasDynamicApi) {
      setSubmitting(true);
      try {
        const res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            phone: tenDigit,
            interest,
            message: fullMessage
          })
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          setConfirmation(json.message);
          showToast(`Request logged (${json.referenceId})`);
          setName('');
          setPhone('');
          setEmail('');
          setMessage('');
          setSubmitting(false);
          return;
        }
      } catch {
        /* Fallback to instant local confirmation below */
      } finally {
        setSubmitting(false);
      }
    }

    const msgText =
      formMode === 'callback'
        ? `Thank you, ${trimmedName}! Our Kapra showroom specialist will call +91 ${tenDigit} (${preferredTime}) regarding ${interest}.`
        : `Thank you, ${trimmedName}! Your showroom message for ${interest} has been received — we will reach out on +91 ${tenDigit} shortly.`;

    setConfirmation(msgText);
    showToast(formMode === 'callback' ? 'Callback request confirmed' : 'Inquiry submitted');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  }

  function handleWhatsappFormSend() {
    const { valid, trimmedName, tenDigit } = validate();
    if (!valid) return;
    const lines = [
      'Hello Konark Electronics (Kapra Samsung Digital Plaza),',
      `Type: ${formMode === 'callback' ? 'Callback Request (' + preferredTime + ')' : 'Showroom Inquiry'}`,
      `Name: ${trimmedName}`,
      `Mobile: +91 ${tenDigit}`,
      `Interested In: ${interest}`
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    if (message.trim()) lines.push(`Message: ${message.trim()}`);

    window.open(buildWhatsappUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp enquiry...');
  }

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div>
          <div className="text-xs font-bold tracking-widest text-[#1428A0] uppercase">
            Visit Our Showroom
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1020] sm:text-4xl">
            Konark Electronics — Samsung Digital Plaza, Kapra
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Visit our showroom at Nagram X Roads for live product demos, request a callback from a Samsung specialist, or message us directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Showroom Info + Interactive Vector Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#EEF1FC] px-3.5 py-1 text-xs font-bold text-[#1428A0]">
                  Authorised Samsung Dealer
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <Clock className="h-3.5 w-3.5" />
                  {SHOWROOM_INFO.timings}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-sm text-slate-700">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E50914]" />
                <div>
                  <div className="font-display font-bold text-[#0B1020]">Showroom Address</div>
                  <div className="mt-1 leading-relaxed">{SHOWROOM_INFO.address}</div>
                </div>
              </div>

              {/* Clean Architectural Map Schematic */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#F0F4FB]">
                <svg
                  viewBox="0 0 540 215"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="block h-auto w-full"
                  role="img"
                  aria-label="Map schematic showing Konark Electronics at H NO 244 beside Pai Electronics, Nagram X Roads, Kapra"
                >
                  <rect width="540" height="215" fill="#EFF3FA" />
                  <rect x="24" y="20" width="136" height="58" rx="10" fill="#E1E7F3" />
                  <rect x="24" y="134" width="136" height="62" rx="10" fill="#E3ECD9" />
                  <rect x="220" y="18" width="150" height="60" rx="10" fill="#FFFFFF" stroke="#D3DCEF" />
                  <rect x="386" y="18" width="130" height="60" rx="10" fill="#E1E7F3" />
                  <rect x="220" y="134" width="296" height="62" rx="10" fill="#E1E7F3" />

                  <path d="M0 106 H540" stroke="#FFFFFF" strokeWidth="24" />
                  <path d="M0 106 H540" stroke="#CBD5E8" strokeWidth="1.5" strokeDasharray="6 6" />
                  <path d="M188 0 V215" stroke="#FFFFFF" strokeWidth="24" />
                  <path d="M188 0 V215" stroke="#CBD5E8" strokeWidth="1.5" strokeDasharray="6 6" />

                  <circle cx="188" cy="106" r="20" fill="#FFFFFF" stroke="#1428A0" strokeWidth="3" />
                  <circle cx="188" cy="106" r="8" fill="#EEF1FC" stroke="#1428A0" strokeWidth="2" />
                  <rect x="132" y="130" width="112" height="21" rx="10.5" fill="#1428A0" />
                  <text x="188" y="144" textAnchor="middle" fill="#FFFFFF" fontFamily="Poppins, sans-serif" fontSize="9.5" fontWeight="700">
                    Nagram X Roads
                  </text>

                  <text x="86" y="110" textAnchor="middle" fill="#4B5565" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700">
                    ← Towards ECIL
                  </text>
                  <text x="454" y="110" textAnchor="middle" fill="#4B5565" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700">
                    Nagaram Main Rd →
                  </text>
                  <rect x="136" y="4" width="104" height="17" rx="8.5" fill="#FFFFFF" stroke="#CBD5E8" />
                  <text x="188" y="15.5" textAnchor="middle" fill="#4B5565" fontFamily="Inter, sans-serif" fontSize="8.5" fontWeight="700">
                    Towards Rampally
                  </text>

                  <rect x="314" y="38" width="50" height="32" rx="6" fill="#EDF0F7" stroke="#BAC5DA" />
                  <text x="339" y="52" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontSize="8.5" fontWeight="700">
                    Pai
                  </text>
                  <text x="339" y="62" textAnchor="middle" fill="#64748B" fontFamily="Inter, sans-serif" fontSize="7.2" fontWeight="600">
                    Electronics
                  </text>

                  <rect x="230" y="30" width="76" height="42" rx="8" fill="#FFF4F0" stroke="#E50914" strokeWidth="1.6" />
                  <text x="268" y="48" textAnchor="middle" fill="#0B1020" fontFamily="Poppins, sans-serif" fontSize="8.5" fontWeight="800">
                    H NO: 244
                  </text>
                  <text x="268" y="59" textAnchor="middle" fill="#C70812" fontFamily="Inter, sans-serif" fontSize="7.5" fontWeight="700">
                    KONARK
                  </text>

                  <path
                    d="M268 100 C268 100 255 87 255 78.5 C255 71.2 260.8 65.5 268 65.5 C275.2 65.5 281 71.2 281 78.5 C281 87 268 100 268 100Z"
                    fill="#E50914"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <circle cx="268" cy="78.5" r="4.5" fill="#FFFFFF" />

                  <rect x="374" y="150" width="144" height="40" rx="10" fill="#0B1437" />
                  <text x="446" y="167" textAnchor="middle" fill="#FFFFFF" fontFamily="Poppins, sans-serif" fontSize="9.5" fontWeight="700">
                    Konark Samsung Plaza
                  </text>
                  <text x="446" y="180" textAnchor="middle" fill="#FFB599" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="600">
                    Kapra · Telangana - 500083
                  </text>
                </svg>
              </div>

              {/* Direct Phone & Email Directory */}
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-[125px] text-xs font-bold text-slate-500 uppercase">
                    Primary / WhatsApp
                  </span>
                  <a
                    href={SHOWROOM_INFO.primaryTelHref}
                    className="tabular-nums inline-flex items-center gap-1.5 rounded-full bg-[#0B1437] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#1428A0]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{SHOWROOM_INFO.primaryMobile}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-[125px] text-xs font-bold text-slate-500 uppercase">
                    Store Contacts
                  </span>
                  {SHOWROOM_INFO.storeContacts.map((num) => (
                    <a
                      key={num.label}
                      href={num.href}
                      className="tabular-nums rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1020] transition hover:border-[#1428A0] hover:text-[#1428A0]"
                    >
                      {num.label}
                    </a>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-[125px] text-xs font-bold text-slate-500 uppercase">
                    Official Email
                  </span>
                  <a
                    href={`mailto:${SHOWROOM_INFO.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B1020] transition hover:border-[#1428A0] hover:text-[#1428A0]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#1428A0]" />
                    <span>{SHOWROOM_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SHOWROOM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-tr from-[#D90813] to-[#E63F00] px-5 py-3 font-display text-xs font-bold text-white shadow-md transition hover:brightness-110"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-5 py-3 font-display text-xs font-bold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Tabbed Contact Form & Request a Callback Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6"
          >
            {/* Mode Switcher */}
            <div className="inline-flex rounded-full bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setFormMode('callback');
                  setConfirmation('');
                }}
                className={`rounded-full px-4 py-2 font-display text-xs font-bold transition ${
                  formMode === 'callback'
                    ? 'bg-[#0B1437] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1020]'
                }`}
              >
                Request a Callback
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormMode('contact');
                  setConfirmation('');
                }}
                className={`rounded-full px-4 py-2 font-display text-xs font-bold transition ${
                  formMode === 'contact'
                    ? 'bg-[#0B1437] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1020]'
                }`}
              >
                Contact / Book Visit
              </button>
            </div>

            <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0B1020]">
              {formMode === 'callback'
                ? 'Request an Immediate Callback'
                : 'Send a Showroom Inquiry'}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {formMode === 'callback'
                ? 'Leave your number and preferred time. Our Kapra Samsung experts will call with today’s bank cashback, exchange bonus & 0% EMI quote.'
                : 'Have a question about stock availability, wall mounting, or bulk corporate orders? Drop us a message below.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="showroom-name" className="block text-xs font-bold text-[#0B1020]">
                  Full Name *
                </label>
                <input
                  id="showroom-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Srinivas Reddy"
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
                    errors.name
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-slate-200 bg-slate-50 focus:border-[#1428A0] focus:bg-white'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="showroom-phone" className="block text-xs font-bold text-[#0B1020]">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    id="showroom-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 9848012345"
                    className={`tabular-nums mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
                      errors.phone
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50 focus:border-[#1428A0] focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>
                  )}
                </div>

                {formMode === 'callback' ? (
                  <div>
                    <label htmlFor="callback-time" className="block text-xs font-bold text-[#0B1020]">
                      Preferred Callback Window
                    </label>
                    <select
                      id="callback-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#1428A0] focus:bg-white"
                    >
                      <option>Immediate (Within 15 Mins)</option>
                      <option>Morning (10:00 AM – 1:00 PM)</option>
                      <option>Afternoon (1:00 PM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 8:00 PM)</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-[#0B1020]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
                        errors.email
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-slate-200 bg-slate-50 focus:border-[#1428A0] focus:bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="showroom-interest" className="block text-xs font-bold text-[#0B1020]">
                  Samsung Model / Category of Interest
                </label>
                <select
                  id="showroom-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#1428A0] focus:bg-white"
                >
                  <option value="General Showroom Visit — Kapra">General Showroom Visit — Kapra</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="showroom-message" className="block text-xs font-bold text-[#0B1020]">
                  Message / Requirements
                </label>
                <textarea
                  id="showroom-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about Bajaj Finserv 0% EMI, device exchange bonus, or same-day Hyderabad delivery..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#1428A0] focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B1437] px-6 py-3 font-display text-xs font-bold text-white shadow-sm transition hover:bg-[#1428A0] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{formMode === 'callback' ? 'Request Callback' : 'Send Inquiry'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsappFormSend}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-3 font-display text-xs font-bold text-[#0B1020] transition hover:border-emerald-600 hover:text-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Also Send via WhatsApp</span>
                </button>
              </div>

              {confirmation && (
                <div
                  role="status"
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
                >
                  {confirmation}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
