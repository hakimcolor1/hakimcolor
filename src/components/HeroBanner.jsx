'use client';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdBolt, MdDevices } from 'react-icons/md';
import { VscCode } from 'react-icons/vsc';
import {
  SiHtml5, SiCss3, SiTailwindcss, SiBootstrap, SiJavascript, SiReact,
  SiNextdotjs, SiTypescript, SiNodedotjs, SiExpress, SiFirebase, SiJsonwebtokens,
  SiPostgresql, SiMongodb, SiPrisma, SiWordpress,
  SiZod, SiElementor, SiWoocommerce, SiGit, SiGithub,
  SiPostman, SiFigma, SiCanva, SiNetlify, SiVercel, SiRender,
} from 'react-icons/si';

/* ── tech icons for the marquee strip ── */
const ICONS = [
  { icon: SiHtml5, label: 'HTML5', color: '#E34F26' },
  { icon: SiCss3, label: 'CSS3', color: '#1572B6' },
  { icon: SiTailwindcss, label: 'Tailwind', color: '#06B6D4' },
  { icon: SiBootstrap, label: 'Bootstrap', color: '#7952B3' },
  { icon: SiJavascript, label: 'JavaScript', color: '#F7DF1E' },
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, label: 'Next.js', color: '#ffffff' },
  { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
  { icon: SiExpress, label: 'Express', color: '#cccccc' },
  { icon: SiFirebase, label: 'Firebase', color: '#FFCA28' },
  { icon: SiJsonwebtokens, label: 'JWT', color: '#D63AFF' },
  { icon: SiPostgresql, label: 'PostgreSQL', color: '#4f8cc9' },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
  { icon: SiPrisma, label: 'Prisma', color: '#a5b4fc' },
  { icon: SiZod, label: 'Zod', color: '#3068B7' },
  { icon: SiWordpress, label: 'WordPress', color: '#3a9bd9' },
  { icon: SiElementor, label: 'Elementor', color: '#E2185C' },
  { icon: SiWoocommerce, label: 'WooCommerce', color: '#a46cd8' },
  { icon: VscCode, label: 'VS Code', color: '#007ACC' },
  { icon: SiGit, label: 'Git', color: '#F05032' },
  { icon: SiGithub, label: 'GitHub', color: '#ffffff' },
  { icon: SiPostman, label: 'Postman', color: '#FF6C37' },
  { icon: SiFigma, label: 'Figma', color: '#F24E1E' },
  { icon: SiCanva, label: 'Canva', color: '#00C4CC' },
  { icon: SiNetlify, label: 'Netlify', color: '#00AD9F' },
  { icon: SiVercel, label: 'Vercel', color: '#ffffff' },
  { icon: SiRender, label: 'Render', color: '#46E3B7' },
];

/* ── code card lines (token arrays: [text, class]) ── */
const K = 'text-purple-400', P = 'text-sky-300', S = 'text-amber-300',
  B = 'text-orange-400', D = 'text-slate-400', V = 'text-green-400';
const CODE = [
  [['const ', K], ['developer', V], [' = {', D]],
  [['  name', P], [': ', D], ["'Azizul Hakim'", S], [',', D]],
  [['  role', P], [': ', D], ["'Full Stack Developer'", S], [',', D]],
  [['  stack', P], [': [', D], ["'MERN'", S], [', ', D], ["'Next.js'", S], [', ', D], ["'SQL'", S], ['],', D]],
  [['  experience', P], [': ', D], ["'2+ years'", S], [',', D]],
  [['  openToWork', P], [': ', D], ['true', B], [',', D]],
  [['};', D]],
];

function CodeCard() {
  return (
    <motion.div
      className="relative w-full max-w-[440px]"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <div className="absolute -inset-4 bg-green-500/10 blur-3xl rounded-3xl pointer-events-none" />
      <div className="relative rounded-2xl border border-slate-700/70 bg-[#111111]/90 backdrop-blur shadow-2xl shadow-black/50 overflow-hidden">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-700/60 bg-slate-900/60">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-3 text-[11px] text-slate-400 font-mono">hakimcolor.ts</span>
        </div>
        {/* code */}
        <pre className="px-4 py-3.5 font-mono text-[11px] lg:text-[12.5px] leading-[1.75] overflow-hidden">
          {CODE.map((line, i) => (
            <motion.div
              key={i}
              className="flex whitespace-pre"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.12 }}
            >
              <span className="w-6 shrink-0 text-slate-600 select-none">{i + 1}</span>
              {line.map(([t, c], j) => (
                <span key={j} className={c}>{t}</span>
              ))}
              {i === CODE.length - 1 && (
                <span className="ml-0.5 w-[7px] bg-green-400 animate-pulse">&nbsp;</span>
              )}
            </motion.div>
          ))}
        </pre>
      </div>

      {/* floating badges */}
      <motion.div
        className="absolute -top-4 -right-3 flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-slate-900/95 border border-green-500/40 text-[11px] font-semibold text-green-300 shadow-lg"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MdBolt className="text-yellow-400" /> Fast Delivery
      </motion.div>
      <motion.div
        className="absolute -bottom-4 -left-4 flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-slate-900/95 border border-sky-500/40 text-[11px] font-semibold text-sky-300 shadow-lg"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MdDevices /> 100% Responsive
      </motion.div>
    </motion.div>
  );
}

function Marquee() {
  const row = [...ICONS, ...ICONS];
  return (
    <div
      className="relative overflow-hidden border-t border-slate-700/50 bg-slate-950/40 py-2.5"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max gap-6 md:gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        {row.map(({ icon: Icon, label, color }, i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors shrink-0"
            title={label}
          >
            <Icon style={{ color }} className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-[11px] md:text-xs font-medium">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function HeroBanner() {
  return (
    <div className="relative w-full overflow-hidden border-b border-green-500/20 bg-[#0a0a0a]">
      {/* ── background layers ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,197,94,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.25) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)',
        }}
      />
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-green-500/15 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 right-[10%] w-[380px] h-[380px] rounded-full bg-emerald-400/10 blur-[110px] pointer-events-none" />

      {/* ── content ── */}
      <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-8 lg:gap-14 px-5 sm:px-8 lg:px-12 xl:px-16 pt-8 md:pt-10 pb-20 md:pb-28">
        {/* left */}
        <div className="flex flex-col gap-3 md:gap-4 min-w-0">
          <motion.span
            className="self-start inline-flex items-center gap-2 py-1 px-3 rounded-full bg-green-500/10 border border-green-500/30 text-[11px] md:text-xs font-semibold text-green-300"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
            </span>
            Available for freelance &amp; full-time
          </motion.span>

          <motion.p
            className="font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.4rem)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
              hakimcolor
            </span>
            <span className="text-white">.</span>
          </motion.p>

          {/* Full Stack Developer — big, bold, unmissable */}
          <motion.p
            className="font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(1.1rem, 2.6vw, 2.2rem)' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            <span className="text-white">Full </span>
            <span className="text-green-400">Stack </span>
            <span className="text-white">Developer</span>
            <span className="inline-block ml-2 align-middle py-0.5 px-2.5 rounded-md bg-green-500/15 border border-green-500/30 text-green-300 font-bold"
              style={{ fontSize: 'clamp(0.6rem, 1vw, 0.85rem)' }}>
              MERN · Next.js · SQL
            </span>
          </motion.p>

          <motion.p
            className="text-slate-300 leading-relaxed max-w-xl"
            style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.15rem)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            I turn ideas into{' '}
            <span className="text-white font-semibold">fast, scalable &amp; beautiful</span>{' '}
            web apps — from pixel-perfect UI to secure APIs and databases.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-2 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            <a
              href="https://wa.me/8801818777856"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-800/70 border border-slate-700/70 text-[11px] md:text-xs text-slate-200 hover:border-green-500/60 hover:text-white transition-colors"
            >
              <FaWhatsapp className="text-[#25D366] text-sm" /> +880 1818-777856
            </a>
            <a
              href="mailto:hakimcolor777@gmail.com"
              className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-800/70 border border-slate-700/70 text-[11px] md:text-xs text-slate-200 hover:border-green-500/60 hover:text-white transition-colors"
            >
              <MdEmail className="text-green-400 text-sm" /> hakimcolor777@gmail.com
            </a>
          </motion.div>
        </div>

        {/* right — code card (md+) */}
        <div className="hidden md:flex justify-end md:w-[340px] lg:w-[420px]">
          <CodeCard />
        </div>
      </div>

      {/* ── tech marquee strip ── */}
      <div className="absolute bottom-0 inset-x-0">
        <Marquee />
      </div>
    </div>
  );
}
