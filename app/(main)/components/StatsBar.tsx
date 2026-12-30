'use client';

import { useEffect, useRef, useState } from 'react';
import { Exo } from 'next/font/google';

const exo = Exo({ subsets: ['latin'] });

// SAMPLE FIGURES copied from the reference video. They are NOT BLBL's data:
// replace every number before publishing.
const STATS = [
  { value: 2014, label: 'Founded in 2014', animate: false, plain: true },
  { value: 50, suffix: '+', label: 'Customers Served', animate: true },
  { value: 10200, suffix: 'm²', label: 'Factory Area', animate: true },
  { value: 200000, suffix: '+', label: 'Annual Production Capacity', animate: true },
];

const DURATION = 1800;

const StatsBar = () => {
  const ref = useRef<HTMLElement>(null);
  // 1 shows the final numbers, so they are correct without JavaScript.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        let start: number | undefined;
        const tick = (time: number) => {
          start ??= time;
          const t = Math.min((time - start) / DURATION, 1);
          setProgress(1 - Math.pow(1 - t, 3)); // fast start, slow finish
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} aria-label="Company at a glance" className={`${exo.className} bg-neutral-100 py-8`}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-y-6 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1.1fr] lg:px-8">
        <p className="col-span-2 text-center text-xl font-medium leading-snug text-slate-700 lg:col-span-1 lg:text-left">
          Power the world
          <br />
          Green the future.
        </p>

        <dl className="contents">
          {STATS.map((stat) => {
            const format = (n: number) => (stat.plain ? String(n) : n.toLocaleString('en-US'));
            const current = stat.animate ? Math.round(stat.value * progress) : stat.value;

            return (
              <div
                key={stat.label}
                className="flex flex-col-reverse items-center justify-center gap-1 border-neutral-200 px-3 text-center lg:flex-row-reverse lg:justify-end lg:gap-3 lg:border-l lg:px-6 lg:text-left"
              >
                <dt className="max-w-24 text-xs leading-snug text-slate-500">{stat.label}</dt>
                <dd className="flex items-baseline gap-1">
                  <span className="sr-only">
                    {format(stat.value)}
                    {stat.suffix}
                  </span>
                  {/* The hidden final value holds the width while counting */}
                  <span aria-hidden className="grid text-3xl font-bold tabular-nums text-slate-900">
                    <span className="invisible col-start-1 row-start-1">{format(stat.value)}</span>
                    <span className="col-start-1 row-start-1 text-right">{format(current)}</span>
                  </span>
                  {stat.suffix && (
                    <span aria-hidden className="text-base font-bold text-lime-700">
                      {stat.suffix}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};

export default StatsBar;
