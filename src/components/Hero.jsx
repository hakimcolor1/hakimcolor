'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { CONTAINER, BTN_PRIMARY, BTN_SECONDARY, LiveDot } from './ui';
import { TechIcon } from './tech';

const RESUME =
  'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';

const STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'WordPress'];

/* Badges that float around the portrait */
const BADGES = [
  { name: 'React', pos: 'left-[-6%] top-[10%]', delay: '0s' },
  { name: 'Next.js', pos: 'right-[-6%] top-[-3%]', delay: '-1.5s' },
  { name: 'Node.js', pos: 'left-[-9%] bottom-[22%]', delay: '-3s' },
  { name: 'MongoDB', pos: 'right-[-5%] bottom-[10%]', delay: '-4.5s' },
];

const EASE = [0.22, 1, 0.36, 1];
const rise = (i) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 },
});

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div
        className={`${CONTAINER} grid min-h-[calc(100svh-4rem)] items-center gap-14 py-14 md:grid-cols-[minmax(0,1fr)_340px] md:py-20 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-16`}
      >
        <div>
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-3 pr-4 text-sm text-fg-2"
          >
            <LiveDot />
            Open to freelance and full-time work
          </motion.p>

          <motion.h1
            {...rise(1)}
            className="mt-7 max-w-[15ch] font-semibold leading-[1.02] tracking-[-0.04em] text-fg"
            style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5.25rem)' }}
          >
            <span className="sr-only">Muhammad Azizul Hakim, </span>
            Full stack web apps, <span className="text-gradient">built to keep working</span>
          </motion.h1>

          <motion.p {...rise(2)} className="mt-6 h-8 font-mono text-lg text-fg-2 md:text-xl">
            <span className="text-accent">&gt;</span>{' '}
            <TypeAnimation
              sequence={[
                'Full Stack Developer', 2200,
                'MERN & Next.js Developer', 2200,
                'TypeScript + PostgreSQL', 2200,
                'WordPress & WooCommerce', 2200,
              ]}
              wrapper="span"
              speed={55}
              repeat={Infinity}
              className="text-fg"
            />
          </motion.p>

          <motion.p {...rise(3)} className="mt-5 max-w-[36rem] text-lg leading-8 text-fg-2">
            I&apos;m <span className="font-medium text-fg">Muhammad Azizul Hakim</span>, a developer
            from Jashore, Bangladesh. I ship with React, Next.js, Node.js, MongoDB and PostgreSQL, and
            build WordPress stores with Elementor and WooCommerce.
          </motion.p>

          <motion.div {...rise(4)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={BTN_PRIMARY}>
              See projects <span aria-hidden>→</span>
            </a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className={BTN_SECONDARY}>
              Résumé <span aria-hidden className="text-fg-3">↗&#xFE0E;</span>
            </a>
          </motion.div>

          <motion.ul {...rise(5)} className="mt-12 flex flex-wrap gap-2" aria-label="Main stack">
            {STACK.map((name) => (
              <li
                key={name}
                className="inline-flex h-10 items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] pl-1.5 pr-4 text-sm text-fg-2 backdrop-blur transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20"
              >
                <TechIcon name={name} />
                {name}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[400px] md:max-w-none"
        >
          <div className="rounded-[28px] border border-white/10">
            <div className="rounded-[27px] bg-[#131313] p-2.5">
              <div className="relative aspect-square overflow-hidden rounded-[20px]">
                <Image
                  src="/hakimcolor profile.png"
                  alt="Portrait of Muhammad Azizul Hakim"
                  fill
                  priority
                  sizes="(max-width: 768px) 400px, 460px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3">
                <span className="text-sm font-medium text-fg">@hakimcolor</span>
                <span className="font-mono text-xs text-fg-3">Jashore, BD · GMT+6</span>
              </figcaption>
            </div>
          </div>

          {BADGES.map(({ name, pos, delay }) => (
            <span
              key={name}
              className={`float absolute hidden items-center gap-2 rounded-full border border-white/10 bg-[#171717]/90 py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-fg shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur sm:inline-flex ${pos}`}
              style={{ animationDelay: delay }}
              aria-hidden
            >
              <TechIcon name={name} />
              {name}
            </span>
          ))}
        </motion.figure>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-fg-3 transition-colors hover:text-accent md:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/20 pt-2">
          <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        Scroll
      </a>
    </section>
  );
}
