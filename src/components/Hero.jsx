'use client';
import { useRef, useEffect } from 'react';
import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';
import { MdEmail, MdDownload, MdSend, MdCode } from 'react-icons/md';
import {
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
} from 'react-icons/si';

/* ── animation presets ── */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 14 },
  },
};

/* ── animated name ── */
function AnimatedName() {
  const words = [
    { text: 'Muhamaad', color: 'text-white' },
    { text: '\u00A0Azizul', color: 'text-green-400' },
    { text: '\u00A0Hakim', color: 'text-green-400' },
  ];
  let idx = 0;
  return (
    <>
      {words.map((w) => (
        <span key={w.text} className={w.color}>
          {w.text.split('').map((ch) => {
            const i = idx++;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.04, duration: 0.25 }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </>
  );
}

/* ── role typewriter ── */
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

/* ── tech stack pills ── */
const STACK = [
  { label: 'MongoDB', icon: SiMongodb, color: '#4DB33D' },
  { label: 'Express', icon: FaNodeJs, color: '#68A063' },
  { label: 'React', icon: FaReact, color: '#61DAFB' },
  { label: 'Node.js', icon: FaNodeJs, color: '#339933' },
  { label: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { label: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
];

/* ── stats ── */
const STATS = [
  { value: '2+', label: 'Years Exp.' },
  { value: '30+', label: 'Projects' },
  { value: '10+', label: 'Clients' },
  { value: '99%', label: 'Satisfaction' },
];

/* ── social links ── */
const SOCIALS = [
  {
    icon: FaGithub,
    href: 'https://github.com/hakimcolor1',
    color: 'hover:text-white',
  },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7',
    color: 'hover:text-blue-400',
  },
  {
    icon: FaWhatsapp,
    href: 'https://wa.me/8801818777856',
    color: 'hover:text-green-400',
  },
  {
    icon: MdEmail,
    href: 'mailto:hakimcolor777@gmail.com',
    color: 'hover:text-red-400',
    mail: true,
  },
];

/* ════════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════════ */
export default function Hero() {
  const particlesRef = useRef(null);

  useEffect(() => {
    const els = particlesRef.current?.children;
    if (!els) return;
    gsap.to(els, {
      y: 'random(-80, 80)',
      x: 'random(-80, 80)',
      rotation: 'random(-180, 180)',
      duration: 'random(4, 8)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: { amount: 2, from: 'random' },
    });
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center pt-6 pb-24 gap-10 lg:gap-14 w-[95%] mx-auto overflow-hidden min-h-svh lg:flex-row lg:pt-14"
    >
      {/* ── grid bg ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── glow blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[480px] h-[480px] rounded-full opacity-10 blur-3xl bg-green-500 -top-32 -right-32" />
        <div className="absolute w-[360px] h-[360px] rounded-full opacity-8 blur-3xl bg-purple-600 bottom-0 -left-24" />
      </div>

      {/* ── floating code symbols ── */}
      <div
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {[
          '</',
          '/>',
          '{  }',
          '( )',
          '[ ]',
          '&&',
          '=>',
          '++',
          '**',
          'async',
        ].map((s, i) => (
          <motion.div
            key={i}
            className="absolute text-green-500/[0.07] font-mono text-xl font-bold select-none"
            style={{ left: `${8 + i * 9}%`, top: `${12 + i * 8}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.15 }}
          >
            {s}
          </motion.div>
        ))}
      </div>

      {/* ════ LEFT: text ════ */}
      <motion.div
        className="flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-2xl w-full z-10 order-2 lg:order-1"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* badges row */}
        <motion.div
          className="flex items-center gap-2 flex-wrap justify-center md:justify-start"
          variants={item}
        >
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-surface-dark border border-slate-700 text-sm text-slate-300 font-medium">
            👋 Hello, I&apos;m
          </span>
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-green-500/10 border border-green-500/30 text-xs font-semibold text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Available for work
          </span>
        </motion.div>

        {/* name */}
        <motion.h1
          className="font-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
          variants={item}
        >
          <AnimatedName />
        </motion.h1>

        {/* role typer */}
        <motion.h2
          className="font-title text-xl sm:text-2xl md:text-3xl font-bold flex items-center gap-2 justify-center md:justify-start flex-wrap"
          variants={item}
        >
          <span className="p-1.5 rounded-lg bg-green-500/10">
            <MdCode className="text-green-400 text-xl sm:text-2xl" />
          </span>
          <RoleTyper />
        </motion.h2>

        {/* tech stack pills */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center md:justify-start"
          variants={item}
        >
          {STACK.map(({ label, icon: Icon, color }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full bg-surface-dark border border-slate-700/60 text-xs text-slate-300 hover:border-green-500/40 transition-colors"
            >
              <Icon style={{ color }} className="w-3.5 h-3.5" />
              {label}
            </span>
          ))}
        </motion.div>

        {/* bio */}
        <motion.p
          className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg"
          variants={item}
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

        {/* CTA buttons */}
        <motion.div
          className="flex flex-row w-full sm:w-auto gap-3"
          variants={item}
        >
          <motion.button
            onClick={() => {
              const a = document.createElement('a');
              a.href =
                'https://drive.google.com/file/d/1b8rBshfwkjyEOih8A2-Obn7zDqXohPij/view?usp=sharing';
              a.target = '_blank';
              a.click();
            }}
            className="flex-1 sm:flex-none h-12 sm:h-13 px-6 sm:px-8 rounded-full bg-green-500 hover:bg-green-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 24px rgba(34,197,94,0.45)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <MdDownload className="text-xl" />
            Resume
          </motion.button>
          <motion.button
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="flex-1 sm:flex-none h-12 sm:h-13 px-6 sm:px-8 rounded-full border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MdSend className="text-xl" />
            Contact
          </motion.button>
        </motion.div>

        {/* social icons (mobile) */}
        <motion.div
          className="flex md:hidden items-center gap-3 pt-3 border-t border-slate-800 w-full justify-center"
          variants={item}
        >
          {SOCIALS.map(({ icon: Icon, href, color, mail }, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.25, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <Link
                href={href}
                target={mail ? undefined : '_blank'}
                className={`text-slate-400 ${color} transition-colors`}
              >
                <Icon className="w-5 h-5" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* ── stats bar ── */}
        <motion.div
          className="grid grid-cols-4 gap-2 sm:gap-4 w-full pt-4 border-t border-slate-800/60"
          variants={item}
        >
          {STATS.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center md:items-start gap-0.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <span className="text-xl sm:text-2xl font-extrabold text-green-400 font-title leading-none">
                {value}
              </span>
              <span className="text-[10px] sm:text-xs text-slate-500 leading-tight">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ════ RIGHT: profile ════ */}
      <div className="order-1 lg:order-2 z-10">
        <ProfileCard />
      </div>

      {/* scroll hint */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2 }}
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">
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
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   PROFILE CARD
═══════════════════════════════════════════════════════════════ */
function ProfileCard() {
  return (
    <motion.div
      className="relative shrink-0"
      initial={{ opacity: 0, x: 70 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.85, type: 'spring', stiffness: 65, delay: 0.4 }}
    >
      {/* outer glow ring */}
      <div className="absolute inset-0 rounded-3xl bg-green-500/10 blur-2xl scale-110 pointer-events-none" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* image */}
        <div className="relative w-56 h-64 sm:w-72 sm:h-80 md:w-80 md:h-96 lg:w-96 lg:h-[26rem] rounded-3xl overflow-hidden border border-green-500/20 shadow-2xl shadow-green-500/10">
          <Image
            src="/hakimcolor.png"
            alt="Muhamaad Azizul Hakim"
            fill
            sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
            className="object-cover object-top"
            priority
          />
          {/* subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/60 via-transparent to-transparent" />
        </div>

        {/* corner accents */}
        {[
          '-top-2 -left-2 border-t-2 border-l-2 rounded-tl-2xl',
          '-top-2 -right-2 border-t-2 border-r-2 rounded-tr-2xl',
          '-bottom-2 -left-2 border-b-2 border-l-2 rounded-bl-2xl',
          '-bottom-2 -right-2 border-b-2 border-r-2 rounded-br-2xl',
        ].map((cls, i) => (
          <div key={i} className={`absolute w-7 h-7 border-green-400 ${cls}`} />
        ))}

        {/* experience badge */}
        <motion.div
          className="absolute -bottom-5 -right-3 sm:-right-6 bg-[#0f172a] border border-green-500/30 px-3 py-2 rounded-2xl shadow-2xl flex items-center gap-2.5"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.3, type: 'spring', stiffness: 180 }}
          whileHover={{ scale: 1.06 }}
        >
          <div className="flex -space-x-1.5">
            {[
              { icon: FaReact, bg: '#61DAFB', color: 'text-black' },
              { icon: FaNodeJs, bg: '#339933', color: 'text-white' },
              { icon: SiMongodb, bg: '#fff', color: 'text-green-600' },
              { icon: SiTypescript, bg: '#3178C6', color: 'text-white' },
            ].map((t, i) => (
              <motion.div
                key={i}
                className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#0f172a] p-0.5"
                style={{ backgroundColor: t.bg }}
                whileHover={{ y: -4, zIndex: 10 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <t.icon className={`w-full h-full ${t.color}`} />
              </motion.div>
            ))}
          </div>
          <div className="text-xs font-title font-bold leading-tight">
            <span className="block text-green-400">2+ Years</span>
            <span className="text-slate-400">Experience</span>
          </div>
        </motion.div>

        {/* floating "Open to Work" pill */}
        <motion.div
          className="absolute -top-4 -left-3 sm:-left-6 bg-[#0f172a] border border-green-500/30 px-3 py-1.5 rounded-full shadow-xl flex items-center gap-2 text-xs font-semibold text-green-400"
          initial={{ opacity: 0, scale: 0.5, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.6, type: 'spring', stiffness: 180 }}
          whileHover={{ scale: 1.05 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Open to Work
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
