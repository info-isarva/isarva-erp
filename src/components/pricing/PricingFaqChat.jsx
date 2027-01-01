'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

// Short versions of answers from PRICING_FAQS (src/lib/content/pricing.js) — keep them in sync.
const SCRIPT = [
  { q: 'Do you charge per user?', a: 'No — you pay per business, branch or module. Add staff freely.' },
  { q: 'Can I start with one product?', a: 'Yes. Start with any one product and add more whenever you like.' },
  { q: 'Are taxes included?', a: 'Prices exclude GST / VAT. Tax is added on your invoice.' }
];

// Same WhatsApp number the product pages use (e.g. components/pos/PosWhatsAppWidget.jsx)
const WHATSAPP_URL =
  'https://wa.me/919902863697?text=Hi%20ISARVA%20Team%2C%20I%20have%20a%20question%20about%20pricing.';

const MAX_VISIBLE = 4; // last two Q&A pairs
const EASE = [0.22, 1, 0.36, 1];

// Static fallback for prefers-reduced-motion: first two pairs, no loop
const STATIC_MESSAGES = SCRIPT.slice(0, 2).flatMap((m, i) => [
  { id: `q${i}`, from: 'user', text: m.q },
  { id: `a${i}`, from: 'bot', text: m.a }
]);

function Avatar() {
  return (
    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white ring-1 ring-brand-100 shrink-0">
      <Image unoptimized src="/favicon.png" alt="" aria-hidden="true" width={18} height={18} className="w-4 h-4" />
    </span>
  );
}

export default function PricingFaqChat({ onOpenModal }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  // Plays the script while the card is on screen; stops (and cleans up timers) when it leaves.
  useEffect(() => {
    if (reduce || !inView) return undefined;
    let alive = true;
    const timers = [];
    const wait = (ms) => new Promise((resolve) => timers.push(setTimeout(resolve, ms)));
    const push = (msg) => setMessages((prev) => [...prev, msg].slice(-MAX_VISIBLE));

    (async () => {
      let n = 0;
      while (alive) {
        for (const { q, a } of SCRIPT) {
          if (!alive) return;
          push({ id: `q${n}`, from: 'user', text: q });
          await wait(900);
          if (!alive) return;
          setTyping(true);
          await wait(1300);
          if (!alive) return;
          setTyping(false);
          push({ id: `a${n}`, from: 'bot', text: a });
          n += 1;
          await wait(2800);
        }
        if (!alive) return;
        setMessages([]);
        await wait(600);
      }
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      setTyping(false);
    };
  }, [inView, reduce]);

  const shown = reduce ? STATIC_MESSAGES : messages;

  return (
    <div
      ref={ref}
      className="relative w-full max-w-md lg:max-w-none mt-8 rounded-3xl border bg-white overflow-hidden text-left card-shadow-faq-emerald"
    >
      {/* Chat header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-brand-100 bg-gradient-to-r from-brand-500 to-brand-700">
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white shrink-0">
          <Image unoptimized src="/favicon.png" alt="" aria-hidden="true" width={24} height={24} className="w-6 h-6" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-bold text-white">ISARVA Support</span>
          <span className="block text-xs text-brand-50">Ask us anything about pricing</span>
        </span>
      </div>

      {/* Conversation (decorative: the same answers are in the FAQ list, so screen readers skip the loop) */}
      <div className="relative h-72 bg-gradient-to-b from-brand-50 to-white" aria-hidden="true">
        <div className="absolute inset-0 bg-mesh-green opacity-30 pointer-events-none" />
        <div className="relative flex flex-col justify-end gap-2.5 h-full px-4 py-4 overflow-hidden">
          <AnimatePresence initial={false}>
            {shown.map((m) =>
              m.from === 'user' ? (
                <motion.span
                  key={m.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="self-end max-w-64 px-3.5 py-2.5 rounded-2xl rounded-br-md bg-white border border-slate-200 text-sm text-slate-800"
                >
                  {m.text}
                </motion.span>
              ) : (
                <motion.span
                  key={m.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex items-end gap-2 self-start max-w-72"
                >
                  <Avatar />
                  <span className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-gradient-to-br from-brand-500 to-brand-700 text-sm text-white">
                    {m.text}
                  </span>
                </motion.span>
              )
            )}

            {typing && (
              <motion.span
                key="typing"
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-end gap-2 self-start"
              >
                <Avatar />
                <span className="flex items-center gap-1 px-4 py-3.5 rounded-2xl rounded-bl-md bg-white border border-brand-100">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-brand-500"
                      animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Contact */}
      <div className="px-5 py-5 sm:px-6 border-t border-slate-100">
        <span className="block text-base font-bold text-slate-900">Still have questions?</span>
        <span className="block mt-0.5 text-sm text-slate-500">Our team will walk you through the right plan.</span>
        {/* Side by side, except in the narrow lg column (1024–1279px) where the labels would wrap */}
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 mt-4">
          <button type="button" className="btn-brand-primary sm:flex-1" onClick={() => onOpenModal('demo', '')}>
            Talk to us
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-brand-outline sm:flex-1">
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
