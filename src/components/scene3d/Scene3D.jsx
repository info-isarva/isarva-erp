'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Runs when the browser is free, so the 3D never holds up the page itself.
function whenIdle(run) {
  if (window.requestIdleCallback) {
    const id = window.requestIdleCallback(run, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(run, 300);
  return () => clearTimeout(id);
}

/**
 * Fills its parent with a 3D scene that is downloaded only when it is about to be seen.
 * `load` resolves to a function (container, options) => controls; keep it outside the component.
 */
export default function Scene3D({ load, running, mood, onEvent, fallback = null }) {
  const holder = useRef(null);
  const controls = useRef(null);
  const latest = useRef({ running, mood, onEvent });
  const near = useInView(holder, { once: true, margin: '500px 0px' });
  const reduced = useReducedMotion();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    latest.current = { running, mood, onEvent };
    if (mood) controls.current?.setMood(mood);
    controls.current?.setRunning(running);
  }, [running, mood, onEvent]);

  useEffect(() => {
    if (!near) return undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() => {
      load()
        .then((create) => {
          if (cancelled) return;
          const scene = create(holder.current, {
            still: Boolean(reduced),
            onEvent: (name) => latest.current.onEvent?.(name),
          });
          controls.current = scene;
          if (latest.current.mood) scene.setMood(latest.current.mood);
          scene.setRunning(latest.current.running);
          setStatus('ready');
        })
        .catch(() => {
          if (!cancelled) setStatus('failed');
        });
    });
    return () => {
      cancelled = true;
      cancelIdle();
      controls.current?.dispose();
      controls.current = null;
    };
  }, [near, reduced, load]);

  return (
    <>
      <div
        ref={holder}
        className={`absolute inset-0 transition-opacity duration-500 ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      />
      {status === 'failed' && fallback}
    </>
  );
}
