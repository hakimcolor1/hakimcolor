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
  MdWork,
} from 'react-icons/md';
import {
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
} from 'react-icons/si';

/* ── data ─────────────────────────────────────────────────── */
const STACK = [
  { label: 'MongoDB', icon: SiMongodb, color: '#4DB33D' },
  { label: 'React', icon: FaReact, color: '#61DAFB' },
  { label: 'Node.js', icon: FaNodeJs, color: '#68A063' },
  { label: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { label: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
];

const STATS = [
  { value: '2+', label: 'Years Exp.', emoji: '🚀' },
  { value: '30+', label: 'Projects', emoji: '💼' },
  { value: '10+', label: 'Clients', emoji: '🤝' },
  { value: '99%', label: 'Satisfaction', emoji: '⭐' },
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

/* ── role typewriter ──────────────────────────────────────── */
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

/* ── shared CTA buttons ───────────────────────────────────── */
function CTAButtons({ size = 'md' }) {
  const h = size === 'sm' ? 'h-10 px-5 text-sm' : 'h-12 px-7 text-sm';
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
        className={`${h} rounded-full bg-green-500 hover:bg-green-400 text-white font-bold shadow-lg shadow-green-500/30 flex items-center gap-2 cursor-pointer transition-all`}
        whileHover={{ scale: 1.06, boxShadow: '0 0 28px rgba(34,197,94,0.5)' }}
        whileTap={{ scale: 0.95 }}
      >
        <MdDownload className="text-lg" /> Resume
      </motion.button>
      <motion.button
        onClick={() =>
          document
            .getElementById('contact')
            ?.scrollIntoView({ behavior: 'smooth' })
        }
        className={`${h} rounded-full border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-bold flex items-center gap-2 cursor-pointer transition-all`}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        <MdSend className="text-lg" /> Contact
      </motion.button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO
════════════════════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section id="home" className="relative w-full pb-10 md:pb-20">
      {/* ═══ DESKTOP ═══ */}
      <div className="hidden md:block">
        {/* ── BANNER — edge to edge from the sidebar to the right edge of the viewport ── */}
        <motion.div
          className="relative overflow-hidden group w-full"
          style={{ height: 'clamp(240px, 30vw, 420px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* actual banner image — slow cinematic zoom-in on load */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/hakimcolor banner.jpeg"
              alt="Hakim Banner"
              fill
              priority
              className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.03]"
              sizes="100vw"
            />
          </motion.div>

          {/* layered overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/25 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1120]/60 via-transparent to-transparent pointer-events-none" />

          {/* shimmer line at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent" />

          {/* ── floating badge top-right ── */}
          <motion.div
            className="absolute top-5 right-6 lg:right-10 flex items-center gap-2 py-2 px-4 rounded-full bg-[#0b1120]/80 backdrop-blur-md border border-green-500/50 text-xs font-bold text-green-400 shadow-lg shadow-green-500/20"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to Work
          </motion.div>

          {/* ── floating location top-left ── */}
          <motion.div
            className="absolute top-5 left-6 lg:left-10 flex items-center gap-1.5 py-2 px-3.5 rounded-full bg-black/40 backdrop-blur-md border border-slate-600/40 text-xs text-slate-300"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <MdLocationOn className="text-green-400 text-sm" />
            Bangladesh · Remote
          </motion.div>
        </motion.div>

        {/* ── PROFILE CARD (overlaps banner) ── */}
        <div className="relative mx-6 lg:mx-10 xl:mx-16">
          {/* Profile picture */}
          <motion.div
            className="absolute z-20"
            style={{ top: 'clamp(-110px, -7vw, -80px)', left: 0 }}
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.45,
              type: 'spring',
              stiffness: 110,
              damping: 14,
            }}
          >
            {/* glow behind pic */}
            <div className="absolute inset-0 rounded-full bg-green-400/20 blur-2xl scale-125 pointer-events-none" />
            <div
              className="relative rounded-full overflow-hidden border-4 border-[#0b1120] shadow-2xl shadow-green-500/30 ring-2 ring-green-500/50"
              style={{
                width: 'clamp(120px, 11vw, 160px)',
                height: 'clamp(120px, 11vw, 160px)',
              }}
            >
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                priority
                className="object-cover object-top"
                sizes="160px"
              />
            </div>
            {/* online dot */}
            <span className="absolute bottom-2.5 right-2.5 w-4 h-4 rounded-full bg-green-400 border-[3px] border-[#0b1120] shadow-lg shadow-green-400/50 animate-pulse" />
          </motion.div>

          {/* Info row — right of pic */}
          <motion.div
            className="pt-5 pb-4 flex flex-col gap-4"
            style={{ marginLeft: 'clamp(136px, 13vw, 180px)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {/* name + role */}
            <div className="flex flex-col gap-1">
              <h1
                className="font-extrabold tracking-tight leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.5rem)' }}
              >
                <span className="text-white">Muhamaad </span>
                <span className="text-green-400">Azizul Hakim</span>
              </h1>
              <h2
                className="font-semibold flex items-center gap-2 text-slate-200"
                style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.15rem)' }}
              >
                <span className="p-1 rounded-md bg-green-500/15">
                  <MdCode
                    className="text-green-400"
                    style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)' }}
                  />
                </span>
                <RoleTyper />
              </h2>
            </div>

            {/* stack pills */}
            <div className="flex flex-wrap gap-1.5">
              {STACK.map(({ label, icon: Icon, color }) => (
                <motion.span
                  key={label}
                  className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-[#151e32] border border-slate-700/70 text-xs text-slate-300 hover:border-green-500/50 hover:text-white transition-all cursor-default"
                  whileHover={{ scale: 1.06, y: -1 }}
                >
                  <Icon style={{ color }} className="w-3.5 h-3.5" />
                  {label}
                </motion.span>
              ))}
            </div>

            {/* bio */}
            <p
              className="text-slate-400 leading-relaxed max-w-2xl"
              style={{ fontSize: 'clamp(0.8rem, 1vw, 0.95rem)' }}
            >
              Full Stack Developer with{' '}
              <span className="text-green-400 font-semibold">2+ years</span>{' '}
              building scalable apps with MERN, PostgreSQL, TypeScript &amp;
              Next.js. Also a{' '}
              <span className="text-green-400 font-semibold">
                WordPress Elementor
              </span>{' '}
              Developer for fast, SEO-ready sites.
            </p>

            {/* buttons + socials */}
            <div className="flex items-center gap-5 flex-wrap">
              <CTAButtons />
              <div className="flex items-center gap-3 pl-5 border-l border-slate-700/70">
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
            </div>
          </motion.div>
        </div>

        {/* ── STATS BAR ── */}
        <motion.div
          className="mt-8 mx-6 lg:mx-10 xl:mx-16 grid grid-cols-4 divide-x divide-slate-800/80 rounded-2xl overflow-hidden border border-slate-800/60 bg-[#0f172a]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
        >
          {STATS.map(({ value, label, emoji }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center justify-center gap-1 py-5 px-4 group hover:bg-green-500/5 transition-colors cursor-default"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.08 }}
            >
              <span className="text-xl">{emoji}</span>
              <span className="text-2xl lg:text-3xl font-extrabold text-green-400 leading-none group-hover:scale-110 transition-transform">
                {value}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* scroll hint */}
        <motion.div
          className="flex flex-col items-center gap-2 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-slate-600 text-[11px] tracking-[0.2em] uppercase">
            scroll down
          </span>
          <motion.div
            className="w-5 h-9 rounded-full border-2 border-slate-700 flex justify-center pt-1.5"
            animate={{ borderColor: ['#334155', '#22c55e', '#334155'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-1 rounded-full bg-green-400"
              animate={{ y: [0, 14, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ═══ MOBILE ═══ */}
      <div className="md:hidden flex flex-col items-center text-center gap-4 pb-4">
        {/* banner — full bleed on mobile too (parent is 98% wide & centred) */}
        <motion.div
          className="relative"
          style={{
            height: 'clamp(160px, 42vw, 300px)',
            width: '100vw',
            marginLeft: 'calc(50% - 50vw)',
            marginRight: 'calc(50% - 50vw)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/hakimcolor banner.jpeg"
                alt="Banner"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/20 to-transparent" />
          </div>
          {/* shimmer bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

          {/* profile pic centred at bottom of banner */}
          <motion.div
            className="absolute -bottom-11 left-1/2 -translate-x-1/2 z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 130 }}
          >
            <div className="absolute inset-0 rounded-full bg-green-400/20 blur-xl scale-125 pointer-events-none" />
            <div
              className="relative w-22 h-22 rounded-full overflow-hidden border-4 border-[#0b1120] shadow-xl shadow-green-500/25 ring-2 ring-green-500/40"
              style={{ width: 88, height: 88 }}
            >
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                priority
                className="object-cover object-top"
                sizes="88px"
              />
            </div>
            <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#0b1120] animate-pulse shadow-md shadow-green-400/60" />
          </motion.div>
        </motion.div>

        {/* spacer for overlap */}
        <div className="h-9 w-full px-4" />

        {/* available */}
        <motion.span
          className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-green-500/10 border border-green-500/30 text-xs font-bold text-green-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Available for Work
        </motion.span>

        {/* name */}
        <motion.h1
          className="text-2xl font-extrabold tracking-tight leading-tight"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56 }}
        >
          <span className="text-white">Muhamaad </span>
          <span className="text-green-400">Azizul Hakim</span>
        </motion.h1>

        {/* role */}
        <motion.h2
          className="text-sm font-semibold flex items-center justify-center gap-1.5 text-slate-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.63 }}
        >
          <MdCode className="text-green-400 text-base shrink-0" />
          <RoleTyper />
        </motion.h2>

        {/* location */}
        <motion.p
          className="text-xs text-slate-500 flex items-center justify-center gap-1 -mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.68 }}
        >
          <MdLocationOn className="text-green-500 text-sm" /> Bangladesh ·
          Remote
        </motion.p>

        {/* stack pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-1.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.74 }}
        >
          {STACK.map(({ label, icon: Icon, color }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-[#151e32] border border-slate-700/60 text-xs text-slate-300"
            >
              <Icon style={{ color }} className="w-3 h-3" /> {label}
            </span>
          ))}
        </motion.div>

        {/* bio */}
        <motion.p
          className="text-xs text-slate-400 leading-relaxed max-w-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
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

        {/* CTA */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.86 }}
        >
          <CTAButtons size="sm" />
        </motion.div>

        {/* socials */}
        <motion.div
          className="flex items-center gap-4 pt-3 border-t border-slate-800/60 w-full justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.92 }}
        >
          {SOCIALS.map(({ icon: Icon, href, label, color, mail }) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.25, y: -2 }}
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
        </motion.div>

        {/* stats */}
        <motion.div
          className="grid grid-cols-4 w-full rounded-xl overflow-hidden border border-slate-800/60 bg-[#0f172a] divide-x divide-slate-800/60"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.98 }}
        >
          {STATS.map(({ value, label, emoji }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-0.5 py-3 px-1"
            >
              <span className="text-sm">{emoji}</span>
              <span className="text-base font-extrabold text-green-400 leading-none">
                {value}
              </span>
              <span className="text-[9px] text-slate-500 leading-tight">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
