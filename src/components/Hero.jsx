'use client';
import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';
import {
  MdEmail,
  MdDownload,
  MdSend,
  MdCode,
  MdLocationOn,
  MdWeb,
  MdStorage,
  MdShoppingCart,
  MdSpeed,
} from 'react-icons/md';
import {
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
  SiWordpress,
  SiWoocommerce,
} from 'react-icons/si';
import HeroBanner from './HeroBanner';

/* ── data ──────────────────────────────────────────── */
const STACK = [
  { label: 'React.js', icon: FaReact, color: '#61DAFB' },
  { label: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { label: 'Node.js', icon: FaNodeJs, color: '#68A063' },
  { label: 'MongoDB', icon: SiMongodb, color: '#4DB33D' },
  { label: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  { label: 'WordPress', icon: SiWordpress, color: '#3a9bd9' },
  { label: 'WooCommerce', icon: SiWoocommerce, color: '#a46cd8' },
];
const SOCIALS = [
  {
    icon: FaGithub,
    href: 'https://github.com/hakimcolor1',
    label: 'GitHub',
    color: 'hover:text-white',
  },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7',
    label: 'LinkedIn',
    color: 'hover:text-blue-400',
  },
  {
    icon: FaWhatsapp,
    href: 'https://wa.me/8801818777856',
    label: 'WhatsApp',
    color: 'hover:text-green-400',
  },
  {
    icon: MdEmail,
    href: 'mailto:hakimcolor777@gmail.com',
    label: 'Email',
    color: 'hover:text-red-400',
    mail: true,
  },
];

const SERVICES = [
  { icon: MdWeb, title: 'Full Stack Web Apps', desc: 'React / Next.js frontends with Node & Express APIs', color: 'text-green-400', bg: 'bg-green-500/10' },
  { icon: MdStorage, title: 'APIs & Databases', desc: 'Secure REST APIs, JWT auth, MongoDB & PostgreSQL', color: 'text-sky-400', bg: 'bg-sky-500/10' },
  { icon: MdShoppingCart, title: 'WordPress & WooCommerce', desc: 'Elementor sites & online stores, ready to sell', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { icon: MdSpeed, title: 'Speed & SEO', desc: 'Responsive, fast-loading, search-friendly pages', color: 'text-amber-400', bg: 'bg-amber-500/10' },
];

function WhatIDo() {
  return (
    <motion.div
      className="relative rounded-2xl border border-slate-700/60 bg-slate-900/50 backdrop-blur p-4 md:p-5"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <div className="absolute inset-x-6 -top-px h-px bg-gradient-to-r from-transparent via-green-400/70 to-transparent" />
      <p className="text-[11px] uppercase tracking-[0.2em] text-green-400 font-semibold mb-3">
        What I do
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
        {SERVICES.map(({ icon: Icon, title, desc, color, bg }, i) => (
          <motion.div
            key={title}
            className="group flex items-start gap-3 p-2.5 rounded-xl border border-transparent hover:border-slate-700/70 hover:bg-slate-800/50 transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.08 }}
          >
            <span className={`shrink-0 p-2 rounded-lg ${bg}`}>
              <Icon className={`w-5 h-5 ${color} group-hover:scale-110 transition-transform`} />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-white">{title}</span>
              <span className="text-xs text-slate-400 leading-snug">{desc}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ── role typewriter ───────────────────────────────── */
function RoleTyper() {
  const roles = [
    'MERN Stack Developer',
    'Full Stack Developer',
    'React Developer',
    'Node.js Developer',
    'WordPress Developer',
  ];
  const [display, setDisplay] = React.useState('');
  const [roleIdx, setRoleIdx] = React.useState(0);
  const [typing, setTyping] = React.useState(true);
  React.useEffect(() => {
    const cur = roles[roleIdx];
    let t;
    if (typing) {
      if (display.length < cur.length)
        t = setTimeout(() => setDisplay(cur.slice(0, display.length + 1)), 55);
      else t = setTimeout(() => setTyping(false), 2200);
    } else {
      if (display.length > 0)
        t = setTimeout(() => setDisplay(display.slice(0, -1)), 28);
      else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [display, typing, roleIdx]);
  const [first, ...rest] = display.split(' ');
  return (
    <span>
      <span className="text-green-400">{first}</span>
      {rest.length > 0 && <span className="text-white"> {rest.join(' ')}</span>}
      <span className="animate-pulse text-green-400">|</span>
    </span>
  );
}

/* ── CTA buttons ───────────────────────────────────── */
function CTAButtons({ small = false }) {
  const base = small
    ? 'h-9 px-5 text-xs rounded-full font-bold flex items-center gap-1.5 cursor-pointer transition-all'
    : 'h-11 px-7 text-sm rounded-full font-bold flex items-center gap-2 cursor-pointer transition-all';
  return (
    <div className="flex gap-3 flex-wrap">
      <motion.button
        onClick={() => {
          const a = document.createElement('a');
          a.href =
            'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';
          a.target = '_blank';
          a.click();
        }}
        className={`${base} bg-green-500 hover:bg-green-400 text-black shadow-lg shadow-green-500/30`}
        whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(200,255,46,0.5)' }}
        whileTap={{ scale: 0.95 }}
      >
        <MdDownload className="text-base" /> Resume
      </motion.button>
      <motion.button
        onClick={() =>
          document
            .getElementById('contact')
            ?.scrollIntoView({ behavior: 'smooth' })
        }
        className={`${base} border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MdSend className="text-base" /> Contact
      </motion.button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HERO — one responsive layout (mobile → desktop)
   banner (short, cover-cropped) → profile pic overlapping
   bottom-left → name + info left-aligned underneath
════════════════════════════════════════════════════ */
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5 },
});

export default function Hero() {
  return (
    <section id="home" className="w-full pb-12 md:pb-20">
      {/* ── BANNER — coded, full bleed ── */}
      <motion.div
        className="w-screen ml-[calc(50%-50vw)] md:w-full md:ml-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <HeroBanner />
      </motion.div>

      {/* ── PROFILE + INFO ── */}
      <div className="px-3 sm:px-6 lg:px-10 xl:px-16">
        {/* pic row: pic overlaps banner, location chip on the right */}
        <div className="flex items-end justify-between gap-3">
          <motion.div
            className="relative z-10 shrink-0"
            style={{ marginTop: 'clamp(-88px, -7vw, -52px)' }}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.35,
              type: 'spring',
              stiffness: 110,
              damping: 14,
            }}
          >
            <div className="absolute inset-0 rounded-full bg-green-400/25 blur-2xl scale-125 pointer-events-none" />
            <div
              className="relative rounded-full overflow-hidden border-4 border-[#0a0a0a] ring-2 ring-green-500/50 shadow-2xl shadow-green-500/30"
              style={{
                width: 'clamp(96px, 12vw, 160px)',
                height: 'clamp(96px, 12vw, 160px)',
              }}
            >
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                priority
                sizes="160px"
                className="object-cover object-top"
              />
            </div>
            <span className="absolute bottom-[8%] right-[8%] w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-green-400 border-[3px] border-[#0a0a0a] animate-pulse shadow-lg shadow-green-400/60" />
          </motion.div>

          <motion.div
            className="mb-2 flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-800/60 border border-slate-700/50 text-[11px] md:text-xs text-slate-300 whitespace-nowrap"
            {...fadeUp(0.6)}
          >
            <MdLocationOn className="text-green-400 text-sm" />
            Bangladesh · Remote
          </motion.div>
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] gap-8 lg:gap-10 items-start">
        {/* name + info — left aligned */}
        <div className="flex flex-col gap-4 min-w-0">
          <motion.div className="flex flex-col gap-1.5" {...fadeUp(0.5)}>
            <h1
              className="font-extrabold tracking-tight leading-[1.1]"
              style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.6rem)' }}
            >
              <span className="text-white">Muhamaad </span>
              <span className="text-green-400">Azizul Hakim</span>
            </h1>
            <h2
              className="font-semibold flex items-center gap-2 text-slate-200 min-h-[1.6em]"
              style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)' }}
            >
              <span className="p-1 rounded-md bg-green-500/15 shrink-0">
                <MdCode className="text-green-400" />
              </span>
              <RoleTyper />
            </h2>
          </motion.div>

          <div className="h-px bg-gradient-to-r from-green-500/40 via-slate-700/40 to-transparent" />

          {/* tech stack */}
          <motion.div
            className="flex flex-wrap gap-1.5 md:gap-2"
            {...fadeUp(0.62)}
          >
            {STACK.map(({ label, icon: Icon, color }) => (
              <motion.span
                key={label}
                className="inline-flex items-center gap-1.5 py-1 px-2.5 md:px-3 rounded-full bg-slate-800/80 border border-slate-700/60 text-[11px] md:text-xs text-slate-300 hover:border-green-500/50 hover:text-white transition-colors cursor-default"
                whileHover={{ scale: 1.06, y: -1 }}
              >
                <Icon style={{ color }} className="w-3 h-3 md:w-3.5 md:h-3.5" />
                {label}
              </motion.span>
            ))}
          </motion.div>

          {/* bio */}
          <motion.p
            className="text-[13px] md:text-sm text-slate-400 leading-relaxed max-w-2xl"
            {...fadeUp(0.7)}
          >
            Full Stack Developer with{' '}
            <span className="text-green-400 font-semibold">2+ years</span>{' '}
            building scalable apps with MERN, PostgreSQL, TypeScript &amp;
            Next.js. Also a{' '}
            <span className="text-green-400 font-semibold">
              WordPress Elementor
            </span>{' '}
            Developer for fast, SEO-ready sites.
          </motion.p>

          {/* buttons + socials */}
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
            {...fadeUp(0.78)}
          >
            <CTAButtons />
            <div className="flex items-center gap-4 sm:pl-6 sm:border-l border-slate-700/70">
              {SOCIALS.map(({ icon: Icon, href, label, color, mail }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.25, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    href={href}
                    target={mail ? undefined : '_blank'}
                    aria-label={label}
                    className={`text-slate-400 ${color} transition-colors`}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        <WhatIDo />
        </div>
      </div>
    </section>
  );
}
