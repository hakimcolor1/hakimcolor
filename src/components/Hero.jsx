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

/* ─── data ─────────────────────────────────────────────── */
const STACK = [
  { label: 'MongoDB', icon: SiMongodb, color: '#4DB33D' },
  { label: 'React', icon: FaReact, color: '#61DAFB' },
  { label: 'Node.js', icon: FaNodeJs, color: '#68A063' },
  { label: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { label: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
];

const STATS = [
  { value: '2+', label: 'Years Exp.' },
  { value: '30+', label: 'Projects' },
  { value: '10+', label: 'Clients' },
  { value: '99%', label: 'Satisfaction' },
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

/* ─── role typewriter ───────────────────────────────────── */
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
    const current = roles[roleIdx];
    let t;
    if (typing) {
      if (display.length < current.length)
        t = setTimeout(
          () => setDisplay(current.slice(0, display.length + 1)),
          55
        );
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

/* ─── CTA buttons (shared) ──────────────────────────────── */
function CTAButtons({ className = '' }) {
  return (
    <div className={`flex gap-3 flex-wrap ${className}`}>
      <motion.button
        onClick={() => {
          const a = document.createElement('a');
          a.href =
            'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';
          a.target = '_blank';
          a.click();
        }}
        className="h-11 px-6 rounded-full bg-green-500 hover:bg-green-400 text-white font-bold text-sm shadow-lg shadow-green-500/30 flex items-center gap-2 cursor-pointer transition-all"
        whileHover={{ scale: 1.05, boxShadow: '0 0 22px rgba(34,197,94,0.45)' }}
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
        className="h-11 px-6 rounded-full border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-bold text-sm flex items-center gap-2 cursor-pointer transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MdSend className="text-lg" /> Contact
      </motion.button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO — LinkedIn / Facebook profile layout
════════════════════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section id="home" className="relative w-full pb-10 md:pb-16">
      {/* ══════════════════════════════════════
          DESKTOP  (md and up)
      ══════════════════════════════════════ */}
      <div className="hidden md:block">
        {/* ── Banner ── */}
        <motion.div
          className="relative w-full h-52 lg:h-64 xl:h-72 rounded-b-2xl overflow-hidden"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="/hakimcolor banner.jpeg"
            alt="Banner"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* dark overlay so text above is readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b1120]/80" />

          {/* Available badge — top right of banner */}
          <motion.div
            className="absolute top-4 right-5 inline-flex items-center gap-1.5 py-1.5 px-3.5 rounded-full bg-black/50 backdrop-blur-sm border border-green-500/40 text-xs font-semibold text-green-400"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Available for Work
          </motion.div>
        </motion.div>

        {/* ── Profile row (pic + info) ── */}
        <div className="relative px-6 lg:px-10">
          {/* Profile picture — overlapping banner */}
          <motion.div
            className="absolute -top-16 lg:-top-20 left-6 lg:left-10"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 120 }}
          >
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-[#0b1120] shadow-2xl shadow-green-500/20 ring-2 ring-green-500/30">
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                className="object-cover object-top"
                sizes="160px"
                priority
              />
            </div>
            {/* online dot */}
            <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0b1120] animate-pulse" />
          </motion.div>

          {/* Info card — right of the profile pic */}
          <motion.div
            className="ml-40 lg:ml-52 pt-4 pb-2 flex flex-col gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            {/* Name + role */}
            <div>
              <h1 className="text-2xl lg:text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight">
                <span className="text-white">Muhamaad </span>
                <span className="text-green-400">Azizul Hakim</span>
              </h1>
              <h2 className="text-base lg:text-lg font-semibold mt-0.5 flex items-center gap-1.5 text-slate-300">
                <MdCode className="text-green-400 text-lg shrink-0" />
                <RoleTyper />
              </h2>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MdLocationOn className="text-green-500 text-sm" />
                Bangladesh · Remote
              </p>
            </div>

            {/* tech stack pills */}
            <div className="flex flex-wrap gap-1.5">
              {STACK.map(({ label, icon: Icon, color }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-[#151e32] border border-slate-700/60 text-xs text-slate-300 hover:border-green-500/40 transition-colors"
                >
                  <Icon style={{ color }} className="w-3 h-3" />
                  {label}
                </span>
              ))}
            </div>

            {/* bio */}
            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
              Full Stack Developer with{' '}
              <span className="text-green-400 font-semibold">2+ years</span>{' '}
              building scalable apps with MERN, PostgreSQL, TypeScript &amp;
              Next.js. Also a{' '}
              <span className="text-green-400 font-semibold">
                WordPress Elementor
              </span>{' '}
              Developer for fast, SEO-ready sites.
            </p>

            {/* buttons + socials row */}
            <div className="flex items-center gap-4 flex-wrap">
              <CTAButtons />
              <div className="flex items-center gap-2 border-l border-slate-700 pl-4">
                {SOCIALS.map(({ icon: Icon, href, label, color, mail }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.2, y: -2 }}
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

        {/* ── Stats bar ── */}
        <motion.div
          className="mt-10 mx-6 lg:mx-10 grid grid-cols-4 gap-4 p-5 rounded-2xl bg-[#151e32] border border-slate-800/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          {STATS.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center gap-0.5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.08 }}
            >
              <span className="text-2xl lg:text-3xl font-extrabold text-green-400 leading-none">
                {value}
              </span>
              <span className="text-xs text-slate-500">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* scroll hint */}
        <motion.div
          className="flex flex-col items-center gap-1.5 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <span className="text-slate-600 text-xs tracking-widest uppercase">
            Scroll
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

      {/* ══════════════════════════════════════
          MOBILE  (below md)
      ══════════════════════════════════════ */}
      <div className="md:hidden flex flex-col items-center text-center gap-5 px-4 pt-6 pb-4">
        {/* banner — compact */}
        <motion.div
          className="relative w-full h-36 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src="/hakimcolor banner.jpeg"
            alt="Banner"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b1120]/70" />

          {/* profile pic — centred at bottom of banner */}
          <motion.div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 130 }}
          >
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-[#0b1120] shadow-xl shadow-green-500/20 ring-2 ring-green-500/30">
              <Image
                src="/hakimcolor profile.png"
                alt="Muhamaad Azizul Hakim"
                fill
                className="object-cover object-top"
                sizes="80px"
                priority
              />
            </div>
            <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#0b1120] animate-pulse" />
          </motion.div>
        </motion.div>

        {/* spacer for pic overlap */}
        <div className="h-10" />

        {/* available badge */}
        <motion.span
          className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-green-500/10 border border-green-500/30 text-xs font-semibold text-green-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Available for Work
        </motion.span>

        {/* name */}
        <motion.h1
          className="text-3xl font-extrabold tracking-tight leading-tight"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <span className="text-white">Muhamaad </span>
          <span className="text-green-400">Azizul Hakim</span>
        </motion.h1>

        {/* role */}
        <motion.h2
          className="text-base font-semibold flex items-center justify-center gap-1.5 text-slate-300"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68 }}
        >
          <MdCode className="text-green-400 text-lg" />
          <RoleTyper />
        </motion.h2>

        {/* location */}
        <motion.p
          className="text-xs text-slate-500 flex items-center justify-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.74 }}
        >
          <MdLocationOn className="text-green-500 text-sm" />
          Bangladesh · Remote
        </motion.p>

        {/* stack pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-1.5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {STACK.map(({ label, icon: Icon, color }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-[#151e32] border border-slate-700/60 text-xs text-slate-300"
            >
              <Icon style={{ color }} className="w-3 h-3" />
              {label}
            </span>
          ))}
        </motion.div>

        {/* bio */}
        <motion.p
          className="text-sm text-slate-400 leading-relaxed max-w-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.88 }}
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
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
        >
          <CTAButtons className="justify-center" />
        </motion.div>

        {/* socials */}
        <motion.div
          className="flex items-center gap-3 pt-2 border-t border-slate-800 w-full justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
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
          className="grid grid-cols-4 gap-3 w-full pt-3 border-t border-slate-800/60"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <span className="text-lg font-extrabold text-green-400 leading-none">
                {value}
              </span>
              <span className="text-[10px] text-slate-500 leading-tight">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
