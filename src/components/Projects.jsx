'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { MdArrowOutward, MdCheck } from 'react-icons/md';
import { FaGithub } from 'react-icons/fa';
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJsonwebtokens, SiFirebase,
  SiTailwindcss, SiDocker, SiGithubactions, SiNextdotjs, SiTypescript,
  SiPostgresql, SiPrisma, SiStripe, SiZod, SiFramer, SiVercel, SiChartdotjs,
} from 'react-icons/si';

const projects = [
  {
    title: 'Local Chef Bazaar',
    description:
      'A local chef bazaar app where admins manage users, chefs upload food, and users order meals with JWT authentication and real-time updates.',
    image: '/localchefBzer_hakimcolor.png',
    liveUrl: 'https://localchefbazaarbyhakimcolor.netlify.app/',
    githubUrl:
      'https://github.com/hakimcolor/UI-LocalChefBazaar-Marketplace-for-Local-Home-Cooked-Meals',
    tags: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'JWT',
      'Firebase',
      'Tailwind CSS',
      'Docker',
      'CI/CD',
    ],
  },

  {
    title: 'FixItNow',
    description:
      'A full-stack on-demand home services marketplace that connects customers with skilled technicians through service discovery, real-time booking, secure digital payments, and transparent reviews.',
    image: '/fixitnow.png',
    liveUrl: 'https://fix-it-now-frontend-rosy.vercel.app/',
    githubUrl: 'https://github.com/hakimcolor/Fix-it-now-Frontend',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'JWT',
      'Stripe',
      'SSLCommerz',
      'Zod',
      'Tailwind CSS',
      'Framer Motion',
      'Vercel',
    ],
  },

  {
    title: 'Finance Management App',
    description:
      'A comprehensive money management application for tracking income, expenses, and financial reports with interactive charts and analytics.',
    image: '/finance management app.png',
    liveUrl: 'https://fineasmanagmentapp.netlify.app/',
    githubUrl:
      'https://github.com/hakimcolor/FinEaseUIIIIIIIIIIIIIIIIIIIIIIIII---Personal-Finance-Management-App',
    tags: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Chart.js',
      'Tailwind CSS',
      'Docker',
    ],
  },
  {
    title: 'Community Cleanliness',
    description:
      'A community-based platform where users can donate for public damage and upload posts about damaged public property to keep communities clean.',
    image: '/ComunityCCIRP.png',
    liveUrl: 'https://community-cleanliness.netlify.app/',
    githubUrl: 'https://github.com/hakimcolor/Community-cleanliness-and-issue',
    tags: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'Tailwind CSS',
      'Firebase',
      'CI/CD',
    ],
  },
  {
    title: 'Winter Pet Care',
    description:
      'A pet care website where you can find many different services and book any service easily for your beloved pets during the winter season.',
    image: '/winter pet care.png',
    liveUrl: 'https://petcareinwinterssevises.netlify.app/',
    githubUrl: 'https://github.com/hakimcolor',
    tags: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'Firebase',
      'Tailwind CSS',
    ],
  },
];

/* ── category label per project (by title) ── */
const CATEGORY = {
  'Local Chef Bazaar': 'Marketplace · Full Stack',
  FixItNow: 'Service Marketplace · Full Stack',
  'Finance Management App': 'FinTech · Dashboard',
  'Community Cleanliness': 'Social Impact · Platform',
  'Winter Pet Care': 'Booking · Web App',
};

/* ── key highlights per project (by title) ── */
const HIGHLIGHTS = {
  'Local Chef Bazaar': [
    'Role-based dashboards for admin, chef & user',
    'Secure JWT + Firebase authentication',
    'Meal ordering with real-time updates',
  ],
  FixItNow: [
    'Service discovery & real-time booking',
    'Secure payments with Stripe & SSLCommerz',
    'Transparent reviews for technicians',
  ],
  'Finance Management App': [
    'Track income & expenses in one place',
    'Interactive charts & analytics',
    'Clear financial reports',
  ],
  'Community Cleanliness': [
    'Report damaged public property',
    'Donate to fund community repairs',
    'Community posts & engagement',
  ],
  'Winter Pet Care': [
    'Browse winter pet care services',
    'Book any service in a few clicks',
    'Fully responsive, mobile-friendly UI',
  ],
};

/* ── tech tag → official icon + brand color ── */
const TECH = {
  React: [SiReact, '#61DAFB'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  MongoDB: [SiMongodb, '#47A248'],
  Express: [SiExpress, '#ffffff'],
  'Express.js': [SiExpress, '#ffffff'],
  JWT: [SiJsonwebtokens, '#D63AFF'],
  Firebase: [SiFirebase, '#FFCA28'],
  'Tailwind CSS': [SiTailwindcss, '#06B6D4'],
  Docker: [SiDocker, '#2496ED'],
  'CI/CD': [SiGithubactions, '#2088FF'],
  'Next.js': [SiNextdotjs, '#ffffff'],
  TypeScript: [SiTypescript, '#3178C6'],
  PostgreSQL: [SiPostgresql, '#4169E1'],
  Prisma: [SiPrisma, '#ffffff'],
  Stripe: [SiStripe, '#635BFF'],
  Zod: [SiZod, '#3E67B1'],
  'Framer Motion': [SiFramer, '#ffffff'],
  Vercel: [SiVercel, '#ffffff'],
  'Chart.js': [SiChartdotjs, '#FF6384'],
};

function useIsDesktop() {
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesk(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desk;
}

function TechTag({ name }) {
  const [Icon, color] = TECH[name] || [];
  return (
    <span className="inline-flex items-center gap-1.5 font-body px-2.5 py-1 text-xs font-medium bg-slate-900 text-slate-300 rounded-lg border border-slate-800 hover:border-slate-600 hover:text-white hover:-translate-y-0.5 transition-all cursor-default">
      {Icon ? (
        <Icon className="w-3.5 h-3.5" style={{ color }} />
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
      )}
      {name}
    </span>
  );
}

/* ── big outlined marquee text ── */
function WorkMarquee() {
  const items = Array.from({ length: 6 });
  return (
    <div
      aria-hidden
      className="relative overflow-hidden -mx-[2.5%] py-2 select-none pointer-events-none"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((_, i) => (
          <span
            key={i}
            className="font-title font-extrabold uppercase tracking-tight leading-none px-6 flex items-center gap-10"
            style={{ fontSize: 'clamp(3rem, 9vw, 8rem)' }}
          >
            <span
              className={i % 2 ? 'text-green-500/90' : 'text-transparent'}
              style={i % 2 ? undefined : { WebkitTextStroke: '1.5px rgba(255,255,255,0.18)' }}
            >
              Selected Work
            </span>
            <span className="text-green-500 text-[0.5em]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── screenshot in a browser frame: 3D tilt + cursor-follow "View live" ── */
function BrowserPreview({ project, index }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const scx = useSpring(cx, { stiffness: 400, damping: 30 });
  const scy = useSpring(cy, { stiffness: 400, damping: 30 });
  const [hover, setHover] = useState(false);
  const host = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
    setHover(false);
  };

  return (
    <div className="relative" style={{ perspective: 1200 }}>
      <div className="absolute -inset-6 bg-green-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <motion.a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live demo of ${project.title}`}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={leave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        className="relative block rounded-2xl overflow-hidden border border-slate-700/70 bg-[#0d0d0d] shadow-2xl shadow-black/60 lg:cursor-none"
      >
        {/* browser bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-800 bg-[#161616]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 flex-1 truncate text-[11px] text-slate-500 font-mono bg-black/40 rounded-md px-3 py-1">
            {host}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.title} — ${CATEGORY[project.title] || 'web app'} by hakimcolor`}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            loading={index === 0 ? 'eager' : 'lazy'}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* mobile / touch: static badge */}
          <span className="lg:hidden absolute bottom-3 right-3 inline-flex items-center gap-1 py-1.5 px-3 rounded-full bg-green-500 text-black text-[11px] font-bold shadow-lg">
            View live <MdArrowOutward className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* desktop: cursor-follow circle */}
        <motion.span
          className="hidden lg:flex absolute top-0 left-0 w-24 h-24 -ml-12 -mt-12 rounded-full bg-green-500 text-black flex-col items-center justify-center text-[11px] font-extrabold uppercase tracking-wide shadow-[0_0_40px_rgba(34,197,94,0.6)] pointer-events-none z-20"
          style={{ x: scx, y: scy }}
          initial={false}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <MdArrowOutward className="w-6 h-6 mb-0.5" />
          View live
        </motion.span>
      </motion.a>
    </div>
  );
}

/* ── one stacking card ── */
function ProjectCard({ project, index, total, progress, isDesktop }) {
  const num = String(index + 1).padStart(2, '0');
  const flip = index % 2 === 1;
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, isDesktop && index < total - 1 ? 0.35 : 0]);

  return (
    <div className="lg:sticky" style={{ top: `calc(5.5rem + ${index * 22}px)` }}>
      <motion.article
        style={isDesktop ? { scale, transformOrigin: 'top center' } : undefined}
        className="group relative rounded-3xl p-px overflow-hidden shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)]"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* static border + spinning glow border on hover */}
        <div className="absolute inset-0 rounded-3xl bg-slate-800" />
        <div
          className="absolute left-1/2 top-1/2 w-[200%] aspect-square -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, #22c55e 60deg, transparent 120deg, transparent 360deg)',
            animation: 'border-spin 4s linear infinite',
          }}
        />

        <div className="relative rounded-[calc(1.5rem-1px)] bg-[#0f0f0f] overflow-hidden">
          {/* dim layer while next card slides over */}
          <motion.div className="absolute inset-0 bg-black z-30 pointer-events-none" style={{ opacity: dim }} />

          {/* background glow + giant outlined number */}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
          <span
            aria-hidden
            className={`absolute -bottom-10 ${flip ? 'right-4 lg:right-[47%]' : 'right-4'} font-title font-extrabold leading-none select-none pointer-events-none text-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-500`}
            style={{ fontSize: 'clamp(7rem, 14vw, 13rem)', WebkitTextStroke: '1.5px rgba(34,197,94,0.35)' }}
          >
            {num}
          </span>

          <div
            className={`relative grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8 lg:gap-12 p-5 sm:p-8 lg:p-10 items-center ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}
          >
            <BrowserPreview project={project} index={index} />

            <div className="flex flex-col gap-5 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-title text-sm font-extrabold text-black bg-green-500 rounded-lg px-2.5 py-1 shrink-0">
                    {num}
                  </span>
                  <span className="font-body text-xs uppercase tracking-[0.2em] text-green-400 font-semibold truncate">
                    {CATEGORY[project.title] || 'Web App'}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-600 shrink-0">
                  {num} / {String(total).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-title text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white">
                {project.title}
              </h3>

              <p className="font-body text-slate-400 leading-relaxed text-base">{project.description}</p>

              {HIGHLIGHTS[project.title] && (
                <ul className="flex flex-col gap-2">
                  {HIGHLIGHTS[project.title].map((h, i) => (
                    <motion.li
                      key={h}
                      className="flex items-start gap-2.5 font-body text-sm text-slate-200"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center shrink-0">
                        <MdCheck className="w-3.5 h-3.5 text-green-400" />
                      </span>
                      {h}
                    </motion.li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <TechTag key={tag} name={tag} />
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/live inline-flex items-center gap-2 pl-6 pr-2 py-2 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full text-sm transition-colors shadow-lg shadow-green-500/20"
                >
                  Live Demo
                  <span className="w-8 h-8 rounded-full bg-black text-green-400 flex items-center justify-center group-hover/live:rotate-45 transition-transform">
                    <MdArrowOutward className="w-4 h-4" />
                  </span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 text-white font-bold rounded-full text-sm hover:border-white hover:bg-white hover:text-black transition-colors"
                >
                  <FaGithub className="w-4 h-4" /> Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const listRef = useRef(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] });

  return (
    <section className="flex flex-col gap-12 py-16 w-[95%] mx-auto" id="projects">
      <div className="h-px w-full bg-slate-800 mb-4" />

      {/* header */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col gap-4">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-slate-500">
            (02) — Selected work
          </span>
          <h2 className="font-title text-3xl md:text-5xl font-extrabold tracking-tight flex items-center gap-3">
            <motion.span
              className="w-1.5 h-8 bg-green-500 rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: 32 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
            <span>
              <span className="text-green-500">My</span> <span className="text-white">Projects</span>
            </span>
          </h2>
          <p className="font-body text-slate-400 max-w-xl leading-relaxed">
            Real products I&apos;ve designed, built and shipped — from marketplaces with payments to dashboards
            and community platforms.
          </p>
        </div>
        <Link
          className="self-start md:self-auto group/btn font-body text-sm font-semibold text-white flex items-center gap-2 border border-slate-700 pl-5 pr-2 py-2 rounded-full hover:border-green-500 transition-colors"
          href="https://github.com/hakimcolor"
          target="_blank"
        >
          View all on GitHub
          <span className="w-8 h-8 rounded-full bg-green-500 text-black flex items-center justify-center group-hover/btn:rotate-45 transition-transform">
            <MdArrowOutward className="w-4 h-4" />
          </span>
        </Link>
      </motion.div>

      <WorkMarquee />

      {/* stacking project cards */}
      <div ref={listRef} className="relative flex flex-col gap-8 lg:gap-10">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            total={projects.length}
            progress={scrollYProgress}
            isDesktop={isDesktop}
          />
        ))}
      </div>

      {/* closing CTA */}
      <motion.div
        className="relative overflow-hidden rounded-3xl border border-green-500/30 bg-gradient-to-br from-green-500/15 via-[#0f0f0f] to-[#0f0f0f] p-8 lg:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="font-title text-2xl md:text-4xl font-extrabold text-white leading-tight">
            Want a project like these? <span className="text-green-400">Let&apos;s build yours.</span>
          </p>
          <p className="font-body text-slate-400 mt-2">From idea to launch — fast, scalable and SEO-ready.</p>
        </div>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="group/cta self-start md:self-auto shrink-0 inline-flex items-center gap-2 pl-7 pr-2 py-2 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full transition-colors shadow-lg shadow-green-500/25"
        >
          Start a project
          <span className="w-10 h-10 rounded-full bg-black text-green-400 flex items-center justify-center group-hover/cta:rotate-45 transition-transform">
            <MdArrowOutward className="w-5 h-5" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
