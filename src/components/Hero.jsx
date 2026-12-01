'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CONTAINER, BTN_PRIMARY, BTN_SECONDARY, LiveDot } from './ui';

const RESUME =
  'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';

const FACTS = [
  ['2+', 'years building'],
  ['5', 'live projects'],
  ['4', 'certificates'],
];

/* One entrance for the whole first screen: a short fade and rise */
const enter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

export default function Hero() {
  return (
    <section id="home" className="border-b border-line">
      <motion.div
        {...enter}
        className={`${CONTAINER} grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 md:grid-cols-[minmax(0,1fr)_300px] md:py-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20`}
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-3 pr-4 text-sm text-fg-2">
            <LiveDot />
            Open to freelance and full-time work
          </p>

          <h1
            className="mt-8 max-w-[15ch] font-medium leading-[1.04] tracking-[-0.035em] text-fg"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 4.75rem)' }}
          >
            <span className="sr-only">Muhammad Azizul Hakim, </span>
            Full stack web apps, built to keep working
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-8 text-fg-2">
            I&apos;m Muhammad Azizul Hakim, a developer from Jashore, Bangladesh. I ship with
            React, Next.js, Node.js, MongoDB and PostgreSQL, and build WordPress stores with
            Elementor and WooCommerce.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className={BTN_PRIMARY}>
              See projects
            </a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className={BTN_SECONDARY}>
              Résumé <span aria-hidden className="text-fg-3">↗</span>
            </a>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 border-t border-line pt-6">
            {FACTS.map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-medium tabular-nums tracking-[-0.02em] text-fg">
                  {n}
                </dd>
                <dd className="mt-1 text-sm text-fg-3">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mx-auto w-full max-w-[320px] md:max-w-none">
          <div className="rounded-[20px] border border-line bg-card p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-raised">
              <Image
                src="/hakimcolor profile.png"
                alt="Portrait of Muhammad Azizul Hakim"
                fill
                priority
                sizes="(max-width: 768px) 320px, 380px"
                className="object-cover"
                style={{ objectPosition: '4% 30%' }}
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3">
              <span className="text-sm text-fg">hakimcolor</span>
              <span className="font-mono text-xs text-fg-3">Jashore, BD · GMT+6</span>
            </figcaption>
          </div>
        </figure>
      </motion.div>
    </section>
  );
}
