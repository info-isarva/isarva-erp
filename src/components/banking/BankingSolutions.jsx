'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useInView, useReducedMotion } from 'framer-motion';
import { AppWindow, ChartColumn, CodeXml, RefreshCw, Smartphone, TabletSmartphone } from 'lucide-react';
import SolutionPicture from './SolutionPicture';

// Titles and texts are the ones on isarvait.com
const SOLUTIONS = [
  {
    icon: TabletSmartphone,
    title: 'Digital Transformation',
    text: 'Our IT solutions for banking and digital systems offer a great ROI, together with customer dealings that are customized.',
    tone: { icon: 'bg-blue-600', row: 'lg:bg-blue-100', bar: 'bg-blue-600', shape: 'bg-blue-200' },
  },
  {
    icon: RefreshCw,
    title: 'Legacy Modernization',
    text: 'We offer modernized banking systems with cost-effective IT solutions that are robust, capable of scaling up and require low maintenance.',
    tone: { icon: 'bg-emerald-600', row: 'lg:bg-emerald-100', bar: 'bg-emerald-600', shape: 'bg-emerald-200' },
  },
  {
    icon: Smartphone,
    title: 'Mobility Solutions',
    text: 'Our Mobility solutions have helped customers to improve their relations with their customers, launch new mobility products swiftly.',
    tone: { icon: 'bg-violet-600', row: 'lg:bg-violet-100', bar: 'bg-violet-600', shape: 'bg-violet-200' },
  },
  {
    icon: ChartColumn,
    title: 'Business Analytics',
    text: 'With wide-ranging expertise and analytics solutions, we are aiding financial entities to turn data into usable knowledge.',
    tone: { icon: 'bg-amber-600', row: 'lg:bg-amber-100', bar: 'bg-amber-600', shape: 'bg-amber-100' },
  },
  {
    icon: AppWindow,
    title: 'Banking Website Development',
    text: 'Our experience in Web Development has empowered us to assist financial organizations to re-engineer their existing websites.',
    tone: { icon: 'bg-sky-600', row: 'lg:bg-sky-100', bar: 'bg-sky-600', shape: 'bg-sky-200' },
  },
  {
    icon: CodeXml,
    title: 'Banking Software Development',
    text: 'We make use of a thorough and organized methodology to deliver Banking Application Development and maintenance services.',
    tone: { icon: 'bg-rose-600', row: 'lg:bg-rose-100', bar: 'bg-rose-600', shape: 'bg-rose-100' },
  },
];
const STAY = 8000; // ms each solution stays open on desktop

export default function BankingSolutions() {
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(false);
  const [hovering, setHovering] = useState(false);
  const pictureRef = useRef(null);
  const inView = useInView(pictureRef, { amount: 0.5 });
  const calm = useReducedMotion();
  const moving = wide && inView && !hovering && !calm;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Desktop: the solutions move on by themselves and wait under the mouse. Phones: scrolling leads.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((now) => (now + 1) % SOLUTIONS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const list = (from, place) => (
    <ul className={`text-left lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:gap-4 ${place}`}>
      {SOLUTIONS.slice(from, from + 3).map(({ icon: Icon, title, text, tone }, offset) => {
        const i = from + offset;
        const isActive = i === active;
        return (
          <motion.li
            key={title}
            onViewportEnter={() => {
              if (!wide) setActive(i);
            }}
            viewport={{ margin: '-62% 0px -34% 0px' }}
            onClick={() => setActive(i)}
            className={`relative flex cursor-pointer gap-4 overflow-hidden py-5 transition-colors duration-300 lg:grow lg:flex-col lg:gap-3 lg:rounded-3xl lg:p-4 xl:flex-row xl:gap-4 xl:p-5 ${isActive ? tone.row : 'lg:hover:bg-slate-50'}`}
          >
            <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white ${tone.icon}`}>
              <Icon size={22} />
            </span>
            <div>
              <h3 className="mb-1.5">
                <button type="button" aria-pressed={isActive} className="text-left">{title}</button>
              </h3>
              <p>{text}</p>
            </div>
            {/* Time left before the next solution opens by itself */}
            {isActive && moving && (
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: STAY / 1000, ease: 'linear' }}
                className={`absolute inset-x-0 bottom-0 h-1 origin-left ${tone.bar}`}
              />
            )}
          </motion.li>
        );
      })}
    </ul>
  );

  return (
    <section id="solutions" className="scroll-mt-20 overflow-x-clip bg-white section-padding-sm !py-10 lg:!py-14">
      <MotionConfig reducedMotion="user">
        <div className="site-container">
          <div className="section-header">
            <span className="section-eyebrow">What we do</span>
            <h2 className="text-balance">Our Solutions for Banking &amp; Financial Services</h2>
            <p>Six ways our team helps banks and financial companies.</p>
          </div>

          {/* Desktop: the picture stands between the two lists. Phones: it stays under the header while the list scrolls. */}
          <div
            className="lg:grid lg:grid-cols-12 lg:gap-8"
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHovering(true)}
            onPointerLeave={() => setHovering(false)}
          >
            <div className="sticky top-20 z-10 -mx-4 bg-white px-4 pb-3 lg:static lg:order-2 lg:col-span-4 lg:mx-0 lg:flex lg:items-start lg:p-0 xl:items-center">
              <div ref={pictureRef} className="relative mx-auto w-full max-w-72 sm:max-w-sm lg:sticky lg:top-28 lg:max-w-none xl:relative xl:top-auto">
                {SOLUTIONS.map(({ title, tone }, i) => (
                  <span
                    key={title}
                    aria-hidden="true"
                    className={`absolute inset-x-6 inset-y-2 rounded-t-full rounded-b-3xl transition-opacity duration-500 ${tone.shape} ${i === active ? 'opacity-100' : 'opacity-0'}`}
                  />
                ))}
                <SolutionPicture step={active} running={inView} />
              </div>
            </div>
            {list(0, 'lg:order-1')}
            {list(3, 'lg:order-3')}
          </div>
        </div>
      </MotionConfig>
    </section>
  );
}
