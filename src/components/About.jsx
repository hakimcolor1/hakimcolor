'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaWordpress,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaElementor,
  FaDocker,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiDaisyui,
  SiNetlify,
  SiVercel,
  SiPostman,
  SiWoocommerce,
  SiTypescript,
  SiPrisma,
  SiPostgresql,
  SiMysql,
  SiStripe,
} from 'react-icons/si';
import {
  MdSchool,
  MdMenuBook,
  MdPerson,
  MdEmail,
  MdWork,
  MdLocationOn,
  MdQuestionAnswer,
  MdPayment,
  MdRocketLaunch,
  MdGroups,
  MdLightbulb,
  MdSchedule,
  MdAutoAwesome,
  MdVerified,
  MdArrowOutward,
  MdTravelExplore,
  MdCode,
} from 'react-icons/md';
import { TbBrandNextjs, TbBrandVscode, TbCircleLetterN } from 'react-icons/tb';
import { IoChevronDown } from 'react-icons/io5';
import { VscDatabase } from 'react-icons/vsc';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};
const infoItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

function SectionHeading({ green, white }) {
  return (
    <motion.h2
      className="font-title text-3xl md:text-5xl font-extrabold tracking-tight flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        className="w-1.5 h-8 bg-green-500 rounded-full"
        initial={{ height: 0 }}
        whileInView={{ height: 32 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <span>
        <span className="text-green-500">{green}</span>
        {white && <span className="text-white"> {white}</span>}
      </span>
    </motion.h2>
  );
}

export default function About() {
  return (
    <section
      className="pb-20 w-[95%] mx-auto flex flex-col gap-16 relative z-10"
      id="about"
    >
      <div className="h-px w-full bg-slate-800 mb-4" />
      <motion.div
        className="flex flex-col gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <AboutMe />
        <Skills />
      </motion.div>
      <motion.div
        className="grid grid-cols-1 xl:grid-cols-2 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <Experience />
        <Education />
      </motion.div>
      <FAQ />
    </section>
  );
}

/* ── Bento card with mouse-follow spotlight ── */
function BentoCard({ className = '', children, delay = 0 }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border border-slate-800 bg-[#111111] p-6 lg:p-7 transition-colors duration-300 hover:border-green-500/40 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(34,197,94,0.12), transparent 60%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

function CardLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-green-400 font-semibold mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
      {children}
    </span>
  );
}

function AboutMe() {
  const infoItems = [
    { label: 'Name', value: 'Muhammad Azizul Hakim', icon: MdPerson, color: '#22c55e' },
    { label: 'Email', value: 'hakimcolor777@gmail.com', icon: MdEmail, color: '#EA4335', href: 'mailto:hakimcolor777@gmail.com' },
    { label: 'Experience', value: '2+ years', icon: MdWork, color: '#f59e0b' },
    { label: 'Location', value: 'Jashore, Khulna, Bangladesh', icon: MdLocationOn, color: '#38bdf8' },
  ];

  const languages = [
    { name: 'Bangla', level: 'Native', bar: 100 },
    { name: 'English', level: 'Professional', bar: 80 },
    { name: 'Hindi', level: 'Conversational', bar: 55 },
    { name: 'Urdu', level: 'Basic', bar: 30 },
  ];

  const process = [
    { step: '01', title: 'Discover', desc: 'Understand your goals, users and requirements.', icon: MdLightbulb },
    { step: '02', title: 'Design & Build', desc: 'Clean UI, solid APIs, scalable database design.', icon: MdCode },
    { step: '03', title: 'Launch & Support', desc: 'Deploy, optimise for speed & SEO, then iterate.', icon: MdRocketLaunch },
  ];

  const values = [
    { label: 'Clean Code', icon: MdAutoAwesome },
    { label: 'On-time Delivery', icon: MdSchedule },
    { label: 'Clear Communication', icon: MdGroups },
    { label: 'Continuous Learning', icon: MdMenuBook },
    { label: 'Bug-free & Tested', icon: MdVerified },
    { label: 'SEO-ready', icon: MdTravelExplore },
  ];

  const keywords = ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT Auth'];

  return (
    <div className="space-y-10">
      {/* heading + big statement */}
      <div className="flex flex-col gap-6">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-slate-500">
          (01) — Who I am
        </span>
        <SectionHeading green="About" white="Me" />
        <motion.p
          className="font-title font-bold text-white leading-[1.15] tracking-tight max-w-5xl"
          style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.9rem)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          I build digital products that are{' '}
          <span className="text-green-400">fast</span>,{' '}
          <span className="text-green-400">scalable</span> &amp; designed to{' '}
          <span className="relative inline-block">
            <span className="relative z-10">grow your business.</span>
            <motion.span
              className="absolute left-0 bottom-1 h-3 md:h-4 bg-green-500/30 rounded-sm"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            />
          </span>
        </motion.p>
      </div>

      {/* bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-row-dense gap-4 lg:gap-5">
        {/* story */}
        <BentoCard className="md:col-span-2" delay={0}>
          <CardLabel>My story</CardLabel>
          <p className="font-body text-slate-300 leading-relaxed text-base lg:text-lg">
            I&apos;m <span className="text-white font-semibold">Muhammad Azizul Hakim</span>, a Full Stack
            Developer who turns ideas into scalable, secure web applications. I specialise in{' '}
            <span className="text-white">RESTful APIs</span>, <span className="text-white">JWT &amp; Firebase auth</span>,
            database design and clean, production-ready code.
          </p>
          <p className="font-body text-slate-300 leading-relaxed text-base lg:text-lg mt-4">
            Whether it&apos;s a full-stack app, an API or a polished marketing site, I deliver fast, reliable and
            maintainable solutions. I&apos;m also a{' '}
            <span className="text-green-400 font-semibold">WordPress Elementor Developer</span> building
            conversion-focused, SEO-friendly sites with WooCommerce.
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {keywords.map((k) => (
              <span
                key={k}
                className="text-xs font-medium py-1 px-3 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:border-green-500/50 hover:text-white transition-colors"
              >
                {k}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* photo card */}
        <BentoCard className="!p-0 min-h-[340px]" delay={0.08}>
          <div className="absolute inset-0">
            <Image
              src="/hakimcolor profile.png"
              alt="Muhammad Azizul Hakim — Full Stack Developer from Bangladesh"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
          </div>
          <div className="absolute top-5 left-5 inline-flex items-center gap-2 py-1 px-3 rounded-full bg-black/60 backdrop-blur border border-green-500/40 text-[11px] font-semibold text-green-300">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
            </span>
            Open to work
          </div>
          <div className="absolute bottom-0 inset-x-0 p-6">
            <p className="font-title text-2xl font-extrabold text-white">hakimcolor</p>
            <p className="font-body text-sm text-slate-300 flex items-center gap-1.5 mt-1">
              <MdLocationOn className="text-green-400" /> Based in Bangladesh · Works worldwide
            </p>
          </div>
        </BentoCard>

        {/* how I work */}
        <BentoCard className="md:col-span-2" delay={0.05}>
          <CardLabel>How I work</CardLabel>
          <div className="grid sm:grid-cols-3 gap-5">
            {process.map(({ step, title, desc, icon: Icon }, i) => (
              <div key={step} className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-11 h-11 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-green-400" />
                  </span>
                  <span className="font-title text-3xl font-extrabold text-slate-700 group-hover:text-slate-600 transition-colors">
                    {step}
                  </span>
                  {i < process.length - 1 && (
                    <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-green-500/40 to-transparent" />
                  )}
                </div>
                <h3 className="font-title text-lg font-bold text-white">{title}</h3>
                <p className="font-body text-sm text-slate-400 leading-relaxed mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* languages */}
        <BentoCard delay={0.1}>
          <CardLabel>Languages</CardLabel>
          <div className="flex flex-col gap-4">
            {languages.map((lang, i) => (
              <div key={lang.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-body font-semibold text-white">{lang.name}</span>
                  <span className="font-body text-xs text-slate-500">{lang.level}</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.bar}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* quick info */}
        <BentoCard delay={0.05}>
          <CardLabel>Quick info</CardLabel>
          <div className="flex flex-col gap-3">
            {infoItems.map(({ label, value, icon: Icon, color, href }) => {
              const inner = (
                <>
                  <span
                    className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}1a`, border: `1px solid ${color}40` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span className="font-body text-[10px] uppercase tracking-wider text-slate-500 font-semibold">{label}</span>
                    <span className="font-body text-sm text-white font-medium truncate">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} className="flex items-center gap-3 p-2 -m-2 rounded-xl hover:bg-slate-800/50 transition-colors">
                  {inner}
                </a>
              ) : (
                <div key={label} className="flex items-center gap-3">{inner}</div>
              );
            })}
          </div>
        </BentoCard>

        {/* values */}
        <BentoCard delay={0.1}>
          <CardLabel>What I value</CardLabel>
          <div className="grid grid-cols-2 gap-2.5">
            {values.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-green-500/40 transition-colors"
              >
                <Icon className="w-4 h-4 text-green-400 shrink-0" />
                <span className="font-body text-xs text-slate-200 leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* CTA */}
        <BentoCard className="md:col-span-2 lg:col-span-1 !bg-gradient-to-br from-green-500/15 via-[#111111] to-[#111111] !border-green-500/30" delay={0.15}>
          <div className="flex flex-col h-full justify-between gap-6">
            <div>
              <CardLabel>Let&apos;s talk</CardLabel>
              <p className="font-title text-2xl lg:text-[1.7rem] font-extrabold text-white leading-tight">
                Have a project in mind? Let&apos;s build it{' '}
                <span className="text-green-400">together.</span>
              </p>
              <p className="font-body text-sm text-slate-400 mt-3">
                Search <span className="text-green-400 font-semibold">&quot;hakimcolor&quot;</span> on any platform and you&apos;ll find me.
              </p>
            </div>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="self-start inline-flex items-center gap-2 py-3 px-6 rounded-full bg-green-500 hover:bg-green-400 text-black font-bold text-sm shadow-lg shadow-green-500/25 transition-colors"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Start a project <MdArrowOutward className="w-4 h-4" />
            </motion.button>
          </div>
        </BentoCard>
      </div>
    </div>
  );
}

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      rest: ' Development',
      accent: '#61DAFB',
      skills: [
        { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
        { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
        { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'React JS', icon: FaReact, color: '#61DAFB' },
        { name: 'Next.js', icon: TbBrandNextjs, color: '#ffffff' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
        { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
        { name: 'DaisyUI', icon: SiDaisyui, color: '#F472B6' },
      ],
    },
    {
      title: 'Backend',
      rest: ' Development',
      accent: '#339933',
      skills: [
        { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
        { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
        { name: 'SQL', icon: VscDatabase, color: '#22c55e' },
        { name: 'Prisma', icon: SiPrisma, color: '#5a67d8' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      ],
    },
    {
      title: 'Database',
      rest: '',
      accent: '#47A248',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
        { name: 'MySQL', icon: SiMysql, color: '#00758F' },
        { name: 'NoSQL', icon: VscDatabase, color: '#22c55e' },
      ],
    },
    {
      title: 'Tools',
      rest: ' & Technologies',
      accent: '#F05032',
      skills: [
        { name: 'VS Code', icon: TbBrandVscode, color: '#007ACC' },
        { name: 'Git', icon: FaGitAlt, color: '#F05032' },
        { name: 'GitHub', icon: FaGithub, color: '#ffffff' },
        { name: 'NPM', icon: FaNpm, color: '#CB3837' },
        { name: 'Netlify', icon: SiNetlify, color: '#00C7B7' },
        { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
        { name: 'Docker', icon: FaDocker, color: '#2496ED' },
        { name: 'Beekeeper', icon: VscDatabase, color: '#22c55e' },
        { name: 'CI/CD', icon: FaGitAlt, color: '#F05032' },
      ],
    },
    {
      title: 'WordPress',
      rest: ' Development',
      accent: '#21759B',
      skills: [
        { name: 'WordPress', icon: FaWordpress, color: '#21759B' },
        { name: 'Elementor', icon: FaElementor, color: '#E2155A' },
        { name: 'WooCommerce', icon: SiWoocommerce, color: '#96588A' },
      ],
    },
    {
      title: 'Payment',
      rest: ' Integration',
      accent: '#635BFF',
      skills: [
        { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
        { name: 'SSL Commerz', icon: MdPayment, color: '#22c55e' },
      ],
    },
  ];

  return (
    <motion.div className="space-y-8" id="skills" variants={itemVariants}>
      <SectionHeading green="Skills" white="" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            className="border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl overflow-hidden relative bg-[#0a0a0a]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.08, duration: 0.5 }}
            whileHover={{ borderColor: 'rgba(34,197,94,0.4)', y: -2 }}
          >
            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ backgroundColor: category.accent }}
            />
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-1 h-6 rounded-full"
                style={{ backgroundColor: category.accent }}
              />
              <h4 className="font-title text-base font-bold">
                <span style={{ color: category.accent }}>{category.title}</span>
                <span className="text-white">{category.rest}</span>
              </h4>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="flex flex-col items-center gap-1.5 p-2.5 sm:p-3 rounded-xl bg-slate-900 border border-slate-700 group"
                  style={{ minWidth: '52px' }}
                  whileHover={{ scale: 1.15, y: -4, borderColor: skill.color }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                  title={skill.name}
                >
                  <skill.icon
                    className="text-3xl sm:text-4xl transition-all duration-200 group-hover:drop-shadow-[0_0_8px_var(--ic)]"
                    style={{ color: skill.color, '--ic': skill.color }}
                  />
                  <span className="font-body text-[10px] sm:text-xs text-slate-400 whitespace-nowrap group-hover:text-white transition-colors text-center leading-tight">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Experience() {
  const experiences = [
    {
      title: 'Freelance Full Stack Developer',
      company: 'Self-Employed',
      period: '2023 – Present',
      bullets: [
        'Building responsive full-stack applications with integrated user dashboards and secure multi-role authentication systems.',
        'Delivering client-optimised database architectures using MongoDB, PostgreSQL, and NeonDB.',
        'Developing WordPress sites with Elementor, WooCommerce, and custom theme customisation.',
      ],
    },
    {
      title: 'Full Stack Web Development Training',
      company: 'Programming Hero',
      period: '2024 – 2025',
      bullets: [
        'Completed intensive full-stack engineering training with hands-on mastery in system architecture and API design.',
        'Covered relational & non-relational database management (PostgreSQL, MongoDB) and high-performance deployment pipelines.',
        'Built and deployed production-grade projects using React.js, Node.js, Express.js, Firebase, and JWT.',
      ],
    },
  ];

  return (
    <motion.div className="space-y-6" id="experience" variants={itemVariants}>
      <SectionHeading green="Experience" white="" />
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-slate-800"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <motion.div
              className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-dark border-2 border-green-500 flex items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.2 + 0.3,
                type: 'spring',
                stiffness: 200,
              }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <motion.div
              className="border border-slate-800 p-5 rounded-xl"
              whileHover={{ x: 5, borderColor: 'rgba(34,197,94,0.3)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1">
                <h4 className="font-title text-lg font-bold">
                  <span className="text-green-500">
                    {exp.title.split(' ')[0]}
                  </span>
                  <span className="text-white">
                    {' '}
                    {exp.title.split(' ').slice(1).join(' ')}
                  </span>
                </h4>
                <span className="font-body text-xs font-mono py-1 px-2 rounded bg-slate-800 text-green-400 w-fit">
                  {exp.period}
                </span>
              </div>
              <p className="font-body text-sm font-medium text-slate-300 mb-3">
                {exp.company}
              </p>
              <ul className="space-y-1.5">
                {exp.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 font-body text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Education() {
  const educations = [
    {
      title: 'BBA in Management',
      institution: 'National University, Bangladesh',
      period: '2023 – 2027',
      description:
        'Pursuing Bachelor of Business Administration in Management.',
      icon: MdSchool,
    },
    {
      title: 'Full Stack Certification',
      institution: 'Programming Hero',
      period: '2025',
      description:
        'Intensive bootcamp covering MERN stack development and deployment.',
      icon: MdMenuBook,
    },
  ];

  return (
    <motion.div className="space-y-6" id="education" variants={itemVariants}>
      <SectionHeading green="Education" white="" />
      <div className="space-y-4">
        {educations.map((edu, index) => (
          <motion.div
            key={index}
            className="border border-slate-800 p-5 rounded-xl flex gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ x: 5, borderColor: 'rgba(34,197,94,0.3)' }}
          >
            <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
              <edu.icon className="text-green-400 text-2xl" />
            </div>
            <div>
              <h4 className="font-title text-lg font-bold">
                <span className="text-green-500">
                  {edu.title.split(' ')[0]}
                </span>
                <span className="text-white">
                  {' '}
                  {edu.title.split(' ').slice(1).join(' ')}
                </span>
              </h4>
              <p className="font-body text-green-400 font-medium text-sm mb-1">
                {edu.institution}
              </p>
              <p className="font-body text-slate-500 text-xs mb-2">
                {edu.period}
              </p>
              <p className="font-body text-slate-400 text-sm">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      question: 'Why should you hire me?',
      answer:
        'I bring a strong combination of MERN stack, TypeScript, PostgreSQL, and WordPress expertise. I write clean, maintainable code while ensuring responsive design and excellent UX. I focus on your business goals — helping you grow through effective digital solutions.',
    },
    {
      question: 'How can I help grow your e-commerce business?',
      answer:
        'I build fast, SEO-optimized eCommerce websites using React/Next.js or WordPress with WooCommerce. I focus on conversion optimization, mobile responsiveness, secure payment integration, and a smooth user experience.',
    },
    {
      question: 'What makes my development approach different?',
      answer:
        'I prioritize communication and understanding your business goals first. I write clean, scalable code with proper documentation using modern technologies like TypeScript, Prisma, and PostgreSQL for long-term maintainability.',
    },
    {
      question: 'What is my project delivery process?',
      answer:
        'Structured 5-step approach: 1) Requirements gathering, 2) Design mockups and approval, 3) Development with regular updates, 4) Testing and QA, 5) Deployment and handoff. I keep you informed at every step.',
    },
  ];

  return (
    <motion.div
      className="space-y-6"
      id="faq"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeading green="Frequently" white="Asked Questions" />
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="border border-slate-800 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ borderColor: 'rgba(34,197,94,0.3)' }}
          >
            <button
              className="w-full p-5 flex items-center justify-between text-left"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <MdQuestionAnswer className="text-green-400 text-lg" />
                </div>
                <span className="font-title text-base font-semibold text-white">
                  {faq.question}
                </span>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-green-500"
              >
                <IoChevronDown className="text-xl" />
              </motion.div>
            </button>
            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? 'auto' : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 ml-12 border-l-2 border-green-500/20 pl-4">
                <p className="font-body text-slate-300 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
