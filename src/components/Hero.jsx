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
} from 'react-icons/md';
import {
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
} from 'react-icons/si';

/* ── data ─────────────────────────────────────────────── */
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

/* ── role typewriter ─────────────────────────────────── */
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

/* ── CTA buttons ─────────────────────────────────────── */
function CTAButtons({ small = false }) {
  const cls = small
    ? 'h-10 px-5 text-xs rounded-full font-bold flex items-center gap-1.5 cursor-pointer transition-all'
    : 'h-12 px-7 text-sm rounded-full font-bold flex items-center gap-2 cursor-pointer transition-all';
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
        className={`${cls} bg-green-500 hover:bg-green-400 text-white shadow-lg shadow-green-500/30`}
        whileHover={{ scale: 1.06, boxShadow: '0 0 28px rgba(34,197,94,0.5)' }}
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
        className={`${cls} border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white`}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        <MdSend className="text-base" /> Contact
      </motion.button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   HERO
════════════════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section id="home" className="w-full pb-10 md:pb-16">
      {/* ══════════ DESKTOP ══════════ */}
      <div className="hidden md:block">
        {/* BANNER — 100vw full bleed, escapes sidebar padding + 98% wrapper */}
        <motion.div
          className="relative overflow-hidden"
          style={{
            width: '100vw',
            marginLeft: 'calc(50% - 50vw)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* The banner image — natural aspect ratio, no forced height crop */}
          <div className="relative w-full" style={{ aspectRatio: '1050/350' }}>
            <Image
              src="/hakimcolor banner.jpeg"
              alt="Hakim Banner"
              fill
              priority
              className="object-fill"
              sizes="100vw"
            />
          </div>

          {/* bottom fade into page bg */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent pointer-events-none" />

          {/* green shimmer line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-green-500/70 to-transparent" />

          {/* Open to Work badge */}
          <motion.div
            className="absolute top-4 right-6 flex items-center gap-2 py-1.5 px-4 rounded-full bg-[#0b1120]/80 backdrop-blur-md border border-green-500/50 text-xs font-bold text-green-400 shadow-lg"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to Work
          </motion.div>

          {/* Location badge */}
          <motion.div
            className="absolute top-4 left-6 flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-black/50 backdrop-blur-md border border-slate-600/40 text-xs text-slate-300"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <MdLocationOn className="text-green-400 text-sm" />
            Bangladesh · Remote
          </motion.div>

          {/* Profile pic — bottom-left of banner, overlapping */}
          <motion.div
            className="absolute -bottom-14 left-8 lg:left-14 z-20"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.5,
              type: 'spring',
              stiffness: 100,
              damping: 14,
            }}
          >
            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-green-400/25 blur-2xl scale-125 pointer-events-none" />
            <div className="relative w-28 h-28 lg:w-36 lg:h-36 xl:w-44 xl:h-44 rounded-full overflow-hidden border-4 border-[#0b1120] shadow-2xl shadow-green-500/40 ring-2 ring-green-500/60">
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                priority
                className="object-cover object-top"
                sizes="176px"
              />
            </div>
            {/* online dot */}
            <span className="absolute bottom-3 right-3 w-4 h-4 rounded-full bg-green-400 border-[3px] border-[#0b1120] animate-pulse shadow-md shadow-green-400/60" />
          </motion.div>
        </motion.div>

        {/* INFO SECTION — below banner, left-padded to clear the pic */}
        <div
          className="relative mx-0"
          style={{
            width: '100vw',
            marginLeft: 'calc(50% - 50vw)',
            paddingLeft: 'calc((100vw - 100%) / 2)',
            paddingRight: 'calc((100vw - 100%) / 2)',
          }}
        >
          <motion.div
            className="px-8 lg:px-14 pt-16 pb-4 flex flex-col gap-4"
            style={{ paddingLeft: 'clamp(2rem, 5vw, 4rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            {/* name + role row */}
            <div
              className="flex flex-col gap-1"
              style={{ marginLeft: 'clamp(120px, 12vw, 185px)' }}
            >
              <h1 className="font-extrabold tracking-tight leading-tight text-2xl lg:text-3xl xl:text-4xl">
                <span className="text-white">Muhamaad </span>
                <span className="text-green-400">Azizul Hakim</span>
              </h1>
              <h2 className="font-semibold flex items-center gap-2 text-slate-200 text-sm lg:text-base">
                <span className="p-1 rounded-md bg-green-500/15">
                  <MdCode className="text-green-400 text-base" />
                </span>
                <RoleTyper />
              </h2>
            </div>

            {/* stack + bio + buttons — full width */}
            <div className="flex flex-col gap-3 max-w-3xl">
              {/* stack pills */}
              <div className="flex flex-wrap gap-1.5">
                {STACK.map(({ label, icon: Icon, color }) => (
                  <motion.span
                    key={label}
                    className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-[#151e32] border border-slate-700/70 text-xs text-slate-300 hover:border-green-500/50 hover:text-white transition-all cursor-default"
                    whileHover={{ scale: 1.05, y: -1 }}
                  >
                    <Icon style={{ color }} className="w-3.5 h-3.5" />
                    {label}
                  </motion.span>
                ))}
              </div>

              {/* bio */}
              <p className="text-sm text-slate-400 leading-relaxed">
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
            </div>
          </motion.div>

          {/* STATS BAR */}
          <motion.div
            className="mx-8 lg:mx-14 mt-4 grid grid-cols-4 divide-x divide-slate-800/80 rounded-2xl overflow-hidden border border-slate-800/60 bg-[#0f172a]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
          >
            {STATS.map(({ value, label, emoji }, i) => (
              <motion.div
                key={label}
                className="flex flex-col items-center justify-center gap-1 py-5 group hover:bg-green-500/5 transition-colors cursor-default"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05 + i * 0.08 }}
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
        </div>

        {/* scroll hint */}
        <motion.div
          className="flex flex-col items-center gap-2 mt-8"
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

      {/* ══════════ MOBILE ══════════ */}
      <div className="md:hidden flex flex-col items-center text-center gap-4 pb-4">
        {/* BANNER — full bleed */}
        <motion.div
          className="relative overflow-hidden"
          style={{
            width: '100vw',
            marginLeft: 'calc(50% - 50vw)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full" style={{ aspectRatio: '1050/400' }}>
            <Image
              src="/hakimcolor banner.jpeg"
              alt="Banner"
              fill
              priority
              className="object-fill"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

          {/* profile pic — centred, overlapping bottom of banner */}
          <motion.div
            className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 130 }}
          >
            <div className="absolute inset-0 rounded-full bg-green-400/20 blur-xl scale-125 pointer-events-none" />
            <div
              className="relative rounded-full overflow-hidden border-4 border-[#0b1120] shadow-xl shadow-green-500/30 ring-2 ring-green-500/40"
              style={{ width: 100, height: 100 }}
            >
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                priority
                className="object-cover object-top"
                sizes="100px"
              />
            </div>
            <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#0b1120] animate-pulse" />
          </motion.div>
        </motion.div>

        {/* spacer for pic overlap */}
        <div className="h-14" />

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
          className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight"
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
          className="flex flex-wrap justify-center gap-1.5 px-2"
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
          className="text-xs text-slate-400 leading-relaxed max-w-sm px-2"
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
          <CTAButtons small />
        </motion.div>

        {/* socials */}
        <motion.div
          className="flex items-center gap-4 pt-3 border-t border-slate-800/60 w-full justify-center px-4"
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
          className="grid grid-cols-4 w-full rounded-xl overflow-hidden border border-slate-800/60 bg-[#0f172a] divide-x divide-slate-800/60 mx-2"
          style={{ width: 'calc(100% - 1rem)' }}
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
