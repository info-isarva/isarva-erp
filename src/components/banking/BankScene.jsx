'use client';

import React, { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Scene3D from '../scene3d/Scene3D';
import { workerScene } from '../scene3d/workerScene';

const POSTER = '/images/banking/bank-3d.webp';
const LOAD = workerScene('bank', {}, () => import('./bankBranch').then((scene) => scene.createBankBranch));

// left and top, in percent
const STARS = [[30, 14], [44, 7], [62, 11], [74, 22], [17, 31], [86, 38], [54, 20], [10, 48]];

// An arched window onto a bank: the day passes, the branch closes, the ATM and the phone go on.
export default function BankScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [sky, setSky] = useState('day');

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-t-full bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50"
    >
      <span className="sr-only">
        A bank through one day: in the daytime a customer visits the open branch. At night the branch is closed, but a customer still takes cash from
        the ATM and a payment goes through on the phone.
      </span>
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-b from-indigo-500 via-indigo-400 to-violet-300 transition-opacity duration-1000 ${sky === 'night' ? 'opacity-100' : 'opacity-0'}`}
      >
        {STARS.map(([left, top]) => (
          <span key={left} className="absolute h-1 w-1 rounded-full bg-white" style={{ left: `${left}%`, top: `${top}%` }} />
        ))}
      </div>
      <Scene3D load={LOAD} poster={POSTER} running={inView} onEvent={setSky} fallback={<img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-contain" />} />
    </div>
  );
}
