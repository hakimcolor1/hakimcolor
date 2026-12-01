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

/* ── data ──────────────────────────────────────────── */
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
        className={`${base} bg-green-500 hover:bg-green-400 text-white shadow-lg shadow-green-500/30`}
        whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(34,197,94,0.5)' }}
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
        className={`${base} border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white`}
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
      {/* ── BANNER ──
          mobile: full-bleed (parent is 98% wide & centred)
          desktop: fills the content column beside the fixed sidebar */}
      <motion.div
        className="relative overflow-hidden group w-screen ml-[calc(50%-50vw)] md:w-full md:ml-0"
        style={{ height: 'clamp(140px, 22vw, 290px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/hakimcolor banner.jpeg"
            alt="Hakim banner"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_45%] transition-transform duration-[1500ms] ease-out group-hover:scale-[1.03]"
          />
        </motion.div>

        {/* light fade only at the very bottom so the image stays crisp */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/25 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent" />

        {/* Open to Work */}
        <motion.div
          className="absolute top-3 right-3 md:top-4 md:right-6 flex items-center gap-1.5 py-1 px-3 md:py-1.5 md:px-4 rounded-full bg-[#0b1120]/80 backdrop-blur-md border border-green-500/50 text-[10px] md:text-xs font-bold text-green-400 shadow-lg shadow-green-500/20"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-400 animate-pulse" />
          Open to Work
        </motion.div>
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
            transition={{ delay: 0.35, type: 'spring', stiffness: 110, damping: 14 }}
          >
            <div className="absolute inset-0 rounded-full bg-green-400/25 blur-2xl scale-125 pointer-events-none" />
            <div
              className="relative rounded-full overflow-hidden border-4 border-[#0b1120] ring-2 ring-green-500/50 shadow-2xl shadow-green-500/30"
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
            <span className="absolute bottom-[8%] right-[8%] w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-green-400 border-[3px] border-[#0b1120] animate-pulse shadow-lg shadow-green-400/60" />
          </motion.div>

          <motion.div
            className="mb-2 flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-800/60 border border-slate-700/50 text-[11px] md:text-xs text-slate-300 whitespace-nowrap"
            {...fadeUp(0.6)}
          >
            <MdLocationOn className="text-green-400 text-sm" />
            Bangladesh · Remote
          </motion.div>
        </div>

        {/* name + info — left aligned */}
        <div className="mt-4 flex flex-col gap-4 max-w-4xl">
          <motion.div className="flex flex-col gap-1.5" {...fadeUp(0.5)}>
            <h1
              className="font-extrabold tracking-tight leading-[1.1]"
              style={{ fontSize: 'clamp(1.65rem, 4vw, 3rem)' }}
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
          <motion.div className="flex flex-wrap gap-1.5 md:gap-2" {...fadeUp(0.62)}>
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
            <span className="text-green-400 font-semibold">WordPress Elementor</span>{' '}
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

        {/* stats */}
        <motion.div
          className="mt-8 grid grid-cols-4 divide-x divide-slate-800/80 rounded-xl md:rounded-2xl overflow-hidden border border-slate-800/60 bg-[#0f172a]"
          {...fadeUp(0.9)}
        >
          {STATS.map(({ value, label, emoji }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-0.5 md:gap-1 py-3 md:py-5 px-1 group hover:bg-green-500/5 transition-colors cursor-default"
            >
              <span className="text-sm md:text-xl">{emoji}</span>
              <span className="text-lg md:text-3xl font-extrabold text-green-400 leading-none group-hover:scale-110 transition-transform">
                {value}
              </span>
              <span className="text-[9px] md:text-xs text-slate-500 font-medium text-center leading-tight">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
