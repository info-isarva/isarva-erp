'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BadgePercent,
  Bot,
  Box,
  CalendarDays,
  Check,
  FileText,
  LockKeyhole,
  MessageCircleMore,
  Puzzle,
  Shield,
  Sparkles,
  User,
  Users,
  Waypoints,
} from 'lucide-react';
import Scene3D from '../../scene3d/Scene3D';
import { workerScene } from '../../scene3d/workerScene';
import { Reveal, useLoop } from './shared';

const EASE = [0.22, 1, 0.36, 1];
const ONCE = { once: true, margin: '0px 0px -60px 0px' };

// One story for the whole section: a question is asked, the assistant thinks, the topic lights up.
const THINK_AT = 1300;
const DONE_AT = 2500;
const NEXT_AT = 4800;

const QUESTIONS = [
  {
    icon: Box,
    tone: 'bg-blue-100 text-blue-600',
    shadow: 'card-shadow-blue',
    border: 'border-blue-200/80 hover:border-blue-300',
    active: 'border-blue-500 bg-blue-50/80',
    bar: 'bg-billsoft',
    text: 'How much stock do I have left of each product?',
    topic: 'Stock Levels',
    topicIcon: BarChart3,
  },
  {
    icon: FileText,
    tone: 'bg-emerald-100 text-emerald-700',
    shadow: 'card-shadow-emerald',
    border: 'border-emerald-200/80 hover:border-emerald-300',
    active: 'border-emerald-500 bg-emerald-50/80',
    bar: 'bg-emerald-600',
    text: 'Which invoices are still unpaid?',
    topic: 'Unpaid Invoices',
    topicIcon: FileText,
  },
  {
    icon: User,
    tone: 'bg-violet-100 text-violet-600',
    shadow: 'card-shadow-purple',
    border: 'border-violet-200/80 hover:border-violet-300',
    active: 'border-violet-500 bg-violet-50/80',
    bar: 'bg-violet-600',
    text: 'How much is a customer overdue?',
    topic: 'Customer Overdue',
    topicIcon: Users,
  },
  {
    icon: BadgePercent,
    tone: 'bg-orange-100 text-orange-700',
    shadow: 'card-shadow-orange',
    border: 'border-orange-200/80 hover:border-orange-300',
    active: 'border-orange-500 bg-orange-50/80',
    bar: 'bg-orange-600',
    text: 'What tax changes apply to my business?',
    topic: 'Tax Updates',
    topicIcon: BadgePercent,
  },
];

const MCP_POINTS = [
  ['Ask in your own tool:', 'for example, “Compare this month’s sales with last month.”'],
  ['Read-only access:', 'the connection can view data but cannot edit it.'],
  ['You stay in control:', 'access is limited to what you allow and can be switched off.'],
  ['Works with your setup:', 'your IT team or provider sets it up once.'],
];

const loadRobot = workerScene('robot', {}, () => import('./assistantRobot').then((scene) => scene.createAssistantRobot));

function SpeechBubble({ mood }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute left-1 top-3 sm:left-2 sm:top-6"
      aria-hidden="true"
    >
      <span className="card-shadow-blue relative flex h-16 w-16 items-center justify-center rounded-3xl rounded-br-md bg-white text-billsoft sm:h-20 sm:w-20">
        <AnimatePresence initial={false}>
          <motion.span
            key={mood}
            initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {mood === 'ask' && <span className="text-4xl font-bold sm:text-5xl">?</span>}
            {mood === 'think' && (
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                    className="h-2.5 w-2.5 rounded-full bg-billsoft"
                  />
                ))}
              </span>
            )}
            {mood === 'done' && <Check size={36} strokeWidth={3} className="text-emerald-600" />}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.div>
  );
}

function Topics({ current, done }) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
      {QUESTIONS.map(({ topic, topicIcon: Icon }, i) => {
        const lit = done && i === current;
        return (
          <motion.li
            key={topic}
            animate={{ scale: lit ? 1.04 : 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-300 ${
              lit ? 'bg-billsoft text-white' : 'bg-blue-50 text-slate-800'
            }`}
          >
            <Icon size={18} className={`shrink-0 ${lit ? 'text-white' : 'text-billsoft'}`} aria-hidden="true" />
            <span className="min-w-0 leading-snug">{topic}</span>
          </motion.li>
        );
      })}
    </ul>
  );
}

// Rays drawn in code, not an official logo file.
function Burst() {
  return (
    <motion.svg
      viewBox="0 0 48 48"
      className="h-12 w-12 text-orange-500"
      animate={{ rotate: 360 }}
      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="24" y1="20" x2="24" y2={i % 2 ? 6 : 3} stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${i * 30} 24 24)`} />
      ))}
    </motion.svg>
  );
}

// The question travels to the ERP, the answer travels back.
function Wire({ playing }) {
  return (
    <span className="relative block h-6 min-w-8 flex-1" aria-hidden="true">
      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-violet-200" />
      {playing && (
        <>
          <motion.span
            className="absolute top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full bg-orange-500"
            animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
          />
          <motion.span
            className="absolute top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full bg-violet-600"
            animate={{ left: ['100%', '0%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.2, delay: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
          />
        </>
      )}
    </span>
  );
}

export default function BillingAssistant({ onOpenDemoModal }) {
  const [ref, looping] = useLoop();
  const [current, setCurrent] = useState(0);
  const [mood, setMood] = useState('ask');
  const [picked, setPicked] = useState(false);
  // Counts questions, so asking the same one twice still restarts the story.
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!looping) return undefined;
    setMood('ask');
    const timers = [setTimeout(() => setMood('think'), THINK_AT), setTimeout(() => setMood('done'), DONE_AT)];
    if (!picked) {
      timers.push(
        setTimeout(() => {
          setCurrent((i) => (i + 1) % QUESTIONS.length);
          setRound((n) => n + 1);
        }, NEXT_AT),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [looping, round, picked]);

  const handleAsk = (i) => {
    setPicked(true);
    setCurrent(i);
    setRound((n) => n + 1);
  };

  return (
    <section
      id="ai-assistant"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-white via-blue-50 to-violet-100 section-padding-sm !py-10 lg:!py-14"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
      <div className="site-container relative z-10" ref={ref}>
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/60 bg-blue-100 px-4 py-2 text-sm font-semibold text-slate-900">
              <Sparkles size={18} className="text-billsoft" aria-hidden="true" />
              Ask your ERP anything
            </span>
            <h2 className="mb-4">
              Get answers from your business data,{' '}
              <span className="whitespace-nowrap text-billsoft">
                just by{' '}
                <span className="relative inline-block italic">
                  asking
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2 w-full" aria-hidden="true">
                    <motion.path
                      d="M2 7 Q45 1 98 5"
                      fill="none"
                      strokeWidth="3"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      className="stroke-amber-400"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={ONCE}
                      transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
                    />
                  </svg>
                </span>
              </span>
            </h2>
            <p className="max-w-lg">Skip the reports and filters. Type your question in plain language and get the answer in seconds.</p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="relative mx-auto h-72 max-w-xl sm:h-80 lg:h-96">
              <div className="absolute inset-x-8 bottom-4 top-6 rounded-full bg-blue-200/50 blur-3xl" aria-hidden="true" />
              <Scene3D
                load={loadRobot}
                mood={mood}
                running={looping}
                fallback={
                  <span className="absolute inset-0 flex items-center justify-center text-billsoft" aria-hidden="true">
                    <Bot size={160} strokeWidth={1.2} />
                  </span>
                }
              />
              <SpeechBubble mood={mood} />
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [2, 3, 2] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="card-shadow-blue absolute right-2 top-4 hidden w-48 rounded-2xl bg-white p-3 sm:block"
              >
                <Topics current={current} done={mood === 'done'} />
              </motion.div>
            </div>
            <div className="card-shadow-blue rounded-2xl bg-white p-2 sm:hidden">
              <Topics current={current} done={mood === 'done'} />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <Reveal className="flex">
            <article className="card-shadow-blue flex w-full flex-col rounded-3xl border border-blue-200 bg-white p-5 text-left sm:p-6">
              <div className="mb-3 flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-billsoft text-white">
                  <MessageCircleMore size={26} aria-hidden="true" />
                </span>
                <h3 className="min-w-0">Built-in AI Assistant (Chatbot)</h3>
              </div>
              <p className="mb-4">A chat button sits inside the app on every page. Click it and ask:</p>
              <ul className="grid flex-1 gap-3 sm:grid-cols-2">
                {QUESTIONS.map(({ icon: Icon, tone, shadow, border, active, bar, text }, i) => {
                  const isCurrent = i === current;
                  return (
                    <li key={text} className="flex">
                      <button
                        type="button"
                        onClick={() => handleAsk(i)}
                        aria-pressed={isCurrent}
                        className={`${shadow} relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border-2 p-3.5 text-left transition-colors duration-300 ${
                          isCurrent ? active : `bg-white ${border}`
                        }`}
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                          <Icon size={21} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 text-sm font-medium leading-snug text-slate-900">“{text}”</span>
                        {looping && isCurrent && mood !== 'done' && (
                          <motion.span
                            key={round}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: DONE_AT / 1000, ease: 'linear' }}
                            className={`absolute inset-x-0 bottom-0 h-1 origin-left ${bar}`}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="flex">
            <article className="card-shadow-purple w-full rounded-3xl border border-violet-200 bg-white p-5 text-left sm:p-6">
              <div className="mb-3 flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white">
                  <Puzzle size={26} aria-hidden="true" />
                </span>
                <h3 className="min-w-0">Connect Your Own AI Tools (MCP)</h3>
              </div>
              <p className="mb-4">
                Already use an AI tool such as Claude? With MCP, a secure connection that lets AI tools read your ERP, you can use it right where you work.
              </p>
              <div className="grid items-center gap-5 sm:grid-cols-5 lg:grid-cols-1 xl:grid-cols-5">
                <div className="flex items-center gap-2 rounded-2xl bg-violet-50 p-4 sm:col-span-2 lg:col-span-1 xl:col-span-2">
                  <span className="flex flex-col items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Burst />
                    Claude
                  </span>
                  <Wire playing={looping} />
                  <span className="flex flex-col items-center gap-1.5 text-sm font-bold text-slate-900">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white">
                      <Waypoints size={26} aria-hidden="true" />
                    </span>
                    MCP
                  </span>
                </div>
                <ul className="space-y-2.5 sm:col-span-3 lg:col-span-1 xl:col-span-3">
                  {MCP_POINTS.map(([lead, rest], i) => (
                    <li key={lead} className="flex items-start gap-2.5 text-sm leading-snug text-slate-700">
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={ONCE}
                        transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.3 + i * 0.15 }}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white"
                        aria-hidden="true"
                      >
                        <Check size={13} strokeWidth={3} />
                      </motion.span>
                      <span className="min-w-0">
                        <span className="font-semibold text-slate-900">{lead}</span> {rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-4 flex flex-col items-center gap-4 lg:mt-6 lg:flex-row lg:gap-6">
          <div className="card-shadow-emerald flex w-full flex-1 flex-col gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-left md:flex-row md:items-center">
            <div className="flex flex-1 items-center gap-4">
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center text-emerald-700" aria-hidden="true">
                <motion.span
                  className="absolute inset-0 rounded-full bg-emerald-300"
                  animate={{ scale: [0.8, 1.25], opacity: [0.5, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <Shield size={56} strokeWidth={1.2} className="relative fill-emerald-700" />
                <LockKeyhole size={22} className="absolute text-white" />
              </span>
              <div className="min-w-0">
                <h3>Your data stays safe</h3>
                <span className="mt-1 block text-sm leading-snug text-slate-700">
                  Access is read-only, so the AI can never change your records. Each company’s data is kept separate. API keys are stored encrypted.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 border-t border-emerald-200 pt-4 md:w-64 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <motion.span
                initial={{ backgroundColor: '#94a3b8' }}
                whileInView={{ backgroundColor: '#059669' }}
                viewport={ONCE}
                transition={{ delay: 1, duration: 0.3 }}
                className="flex h-7 w-12 shrink-0 items-center rounded-full p-1"
                aria-hidden="true"
              >
                <motion.span
                  initial={{ x: 0 }}
                  whileInView={{ x: 20 }}
                  viewport={ONCE}
                  transition={{ delay: 1, type: 'spring', stiffness: 420, damping: 26 }}
                  className="h-5 w-5 rounded-full bg-white"
                />
              </motion.span>
              <span className="text-sm leading-snug text-slate-700">You choose whether to switch these features on.</span>
            </div>
          </div>
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full shrink-0 sm:w-auto">
            <CalendarDays size={18} className="shrink-0" aria-hidden="true" />
            <span>Ask for a demo</span>
            <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
