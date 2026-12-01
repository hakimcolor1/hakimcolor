'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CONTAINER, BTN_PRIMARY, BTN_SECONDARY, LiveDot } from './ui';
import { TechIcon } from './tech';

const RESUME =
  'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';

const STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'WordPress'];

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
        className={`${CONTAINER} grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 md:grid-cols-[minmax(0,1fr)_320px] md:py-20 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20`}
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
            Full stack web apps, <span className="text-accent">built to keep working</span>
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
              Résumé <span aria-hidden className="text-fg-3">↗&#xFE0E;</span>
            </a>
          </div>

          <div className="mt-14 border-t border-line pt-6">
            <p className="text-sm text-fg-3">Main stack</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main stack">
              {STACK.map((name) => (
                <li
                  key={name}
                  title={name}
                  className="inline-flex h-10 items-center gap-2.5 rounded-[10px] border border-line bg-card pl-1.5 pr-3.5 text-sm text-fg-2"
                >
                  <TechIcon name={name} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="relative isolate mx-auto w-full max-w-[440px] md:max-w-none">
          <div
            className="pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(61,214,140,0.35), rgba(61,214,140,0))' }}
            aria-hidden
          />
          <div className="rounded-[20px] border border-line bg-card p-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-raised">
              <Image
                src="/hakimcolor profile.png"
                alt="Portrait of Muhammad Azizul Hakim"
                fill
                priority
                sizes="(max-width: 768px) 440px, 440px"
                className="object-cover"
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
