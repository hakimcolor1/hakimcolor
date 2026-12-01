'use client';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { VscCode } from 'react-icons/vsc';
import {
  SiHtml5, SiCss3, SiTailwindcss, SiBootstrap, SiJavascript, SiReact,
  SiNextdotjs, SiTypescript, SiNodedotjs, SiExpress, SiFirebase, SiJsonwebtokens,
  SiPostgresql, SiMongodb, SiPrisma, SiWordpress,
  SiZod, SiElementor, SiWoocommerce, SiGit, SiGithub,
  SiPostman, SiFigma, SiCanva, SiNetlify, SiVercel, SiRender,
} from 'react-icons/si';

/* ── icon grid data — 5 rows × 6 cols ── */
const ICONS = [
  /* row 1 */
  { icon: SiHtml5,        label: 'HTML5',       color: '#E34F26' },
  { icon: SiCss3,         label: 'CSS3',        color: '#1572B6' },
  { icon: SiTailwindcss,  label: 'Tailwind CSS',color: '#06B6D4' },
  { icon: SiBootstrap,    label: 'Bootstrap',   color: '#7952B3' },
  { icon: SiJavascript,   label: 'JavaScript',  color: '#F7DF1E', bg: '#000' },
  { icon: SiReact,        label: 'React',       color: '#61DAFB' },
  /* row 2 */
  { icon: SiNextdotjs,    label: 'Next.js',     color: '#ffffff', bg: '#000' },
  { icon: SiTypescript,   label: 'TypeScript',  color: '#ffffff', bg: '#3178C6' },
  { icon: SiNodedotjs,    label: 'Node.js',     color: '#339933' },
  { icon: SiExpress,      label: 'Express',     color: '#cccccc' },
  { icon: SiFirebase,     label: 'Firebase',    color: '#FFCA28' },
  { icon: SiJsonwebtokens,label: 'JWT',         color: '#D63AFF' },
  /* row 3 */
  { icon: SiPostgresql,   label: 'PostgreSQL',  color: '#336791' },
  { icon: null,           label: 'SQL',         color: '#CC2927', custom: 'SQL' },
  { icon: null,           label: 'NeonDB',      color: '#00E5A0', custom: 'NEO' },
  { icon: SiMongodb,      label: 'MongoDB',     color: '#47A248' },
  { icon: SiPrisma,       label: 'Prisma',      color: '#2D3748' },
  { icon: SiWordpress,    label: 'WordPress',   color: '#21759B' },
  /* row 4 */
  { icon: SiZod,          label: 'Zod',         color: '#3068B7' },
  { icon: SiElementor,    label: 'Elementor',   color: '#E2185C' },
  { icon: SiWoocommerce,  label: 'WooCommerce', color: '#7F54B3' },
  { icon: VscCode,        label: 'VS Code',     color: '#007ACC' },
  { icon: SiGit,          label: 'Git',         color: '#F05032' },
  { icon: SiGithub,       label: 'GitHub',      color: '#ffffff', bg: '#24292E' },
  /* row 5 */
  { icon: SiPostman,      label: 'Postman',     color: '#FF6C37' },
  { icon: SiFigma,        label: 'Figma',       color: '#F24E1E' },
  { icon: SiCanva,        label: 'Canva',       color: '#00C4CC' },
  { icon: SiNetlify,      label: 'Netlify',     color: '#00AD9F' },
  { icon: SiVercel,       label: 'Vercel',      color: '#ffffff', bg: '#000' },
  { icon: SiRender,       label: 'Render',      color: '#46E3B7' },
];

function IconCard({ icon: Icon, label, color, bg, custom }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-1 cursor-default"
      whileHover={{ y: -6, scale: 1.15 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
    >
      <div
        className="w-10 h-10 xl:w-11 xl:h-11 rounded-xl flex items-center justify-center shadow-md"
        style={{ background: bg || 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        {custom ? (
          <span className="text-[10px] font-black" style={{ color }}>{custom}</span>
        ) : Icon ? (
          <Icon style={{ color, fontSize: '1.4rem' }} />
        ) : null}
      </div>
      <span className="text-[8px] xl:text-[9px] text-slate-400 leading-tight text-center whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );
}

export default function HeroBanner() {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #e8f5f0 0%, #d4ede6 30%, #c8e8e0 55%, #b8ddd4 100%)',
        minHeight: 'clamp(200px, 22vw, 310px)',
      }}
    >
      {/* ── decorative background elements ── */}

      {/* large mint circle bottom-left */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(120px, 18vw, 260px)',
          height: 'clamp(120px, 18vw, 260px)',
          bottom: '-8%', left: '2%',
          background: 'radial-gradient(circle, rgba(72,187,120,0.35) 0%, rgba(72,187,120,0.08) 70%)',
        }}
      />

      {/* small circle top-left */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'clamp(40px, 5vw, 70px)',
          height: 'clamp(40px, 5vw, 70px)',
          top: '8%', left: '32%',
          background: 'rgba(72,187,120,0.18)',
        }}
      />

      {/* dot matrix pattern — top left area */}
      <svg
        className="absolute pointer-events-none opacity-30"
        style={{ top: '4%', left: '3%', width: 'clamp(80px, 12vw, 160px)', height: 'clamp(60px, 8vw, 110px)' }}
        viewBox="0 0 160 110"
      >
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 12 }).map((_, col) => (
            <circle key={`${row}-${col}`} cx={col * 14 + 7} cy={row * 14 + 7} r="1.8" fill="#2d8a60" />
          ))
        )}
      </svg>

      {/* diagonal geometric lines — right background */}
      <svg
        className="absolute pointer-events-none opacity-20"
        style={{ top: 0, right: 0, width: '45%', height: '100%' }}
        viewBox="0 0 400 300" preserveAspectRatio="none"
      >
        <line x1="350" y1="0" x2="400" y2="300" stroke="#2d8a60" strokeWidth="1" />
        <line x1="300" y1="0" x2="400" y2="200" stroke="#2d8a60" strokeWidth="0.8" />
        <line x1="380" y1="0" x2="350" y2="300" stroke="#2d8a60" strokeWidth="0.6" />
        <line x1="250" y1="80" x2="400" y2="150" stroke="#2d8a60" strokeWidth="0.6" />
      </svg>

      {/* ── LEFT SIDE: contact + brand name ── */}
      <div
        className="absolute flex flex-col justify-center"
        style={{
          left: 'clamp(20px, 4vw, 56px)',
          top: 0, bottom: 0,
          width: 'clamp(180px, 32vw, 440px)',
        }}
      >
        {/* contact info */}
        <div className="flex flex-col gap-1 mb-3">
          <div className="flex items-center gap-2">
            <FaWhatsapp style={{ color: '#25D366', fontSize: 'clamp(12px, 1.4vw, 18px)' }} />
            <span
              className="font-semibold text-slate-700"
              style={{ fontSize: 'clamp(10px, 1.2vw, 16px)' }}
            >
              +8801818777856
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MdEmail style={{ color: '#2d8a60', fontSize: 'clamp(12px, 1.4vw, 18px)' }} />
            <span
              className="font-medium text-slate-600"
              style={{ fontSize: 'clamp(9px, 1vw, 14px)' }}
            >
              hakimcolor777@gmail.com
            </span>
          </div>
        </div>

        {/* brand name */}
        <div>
          <h2
            className="font-black text-green-700 leading-none tracking-tight"
            style={{
              fontSize: 'clamp(28px, 5.5vw, 80px)',
              textShadow: '0 2px 12px rgba(45,138,96,0.15)',
              fontFamily: 'var(--font-syne), sans-serif',
            }}
          >
            hakimcolor
          </h2>
          {/* underline */}
          <div className="flex items-center gap-1 mt-1">
            <div
              className="rounded-full bg-green-500"
              style={{ width: 'clamp(6px, 0.6vw, 8px)', height: 'clamp(6px, 0.6vw, 8px)' }}
            />
            <div
              className="rounded-full bg-green-400"
              style={{ height: '3px', width: 'clamp(60px, 10vw, 140px)' }}
            />
          </div>
        </div>
      </div>

      {/* ── RIGHT SIDE: icon grid ── */}
      <div
        className="absolute top-0 bottom-0 right-0 flex items-center"
        style={{ paddingRight: 'clamp(8px, 2vw, 32px)', paddingTop: 8, paddingBottom: 8 }}
      >
        <div
          className="grid gap-x-2 gap-y-2 xl:gap-x-3 xl:gap-y-2.5"
          style={{ gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' }}
        >
          {ICONS.map((props) => (
            <IconCard key={props.label} {...props} />
          ))}
        </div>
      </div>

      {/* green shimmer line bottom */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-green-500/70 to-transparent" />
    </div>
  );
}
