'use client';
import { useState } from 'react';
import { TechIcon } from './tech';
import { HiPlus } from 'react-icons/hi';
import {
  HiOutlineCodeBracket,
  HiOutlineCircleStack,
  HiOutlineShoppingBag,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';
import { SECTION, SectionHeader, CARD, CARD_HOVER } from './ui';

export default function About() {
  return (
    <>
      <AboutMe />
      <Skills />
      <Journey />
      <FAQ />
    </>
  );
}

/* ── About ─────────────────────────────────────────── */
function AboutMe() {
  const facts = [
    ['Name', 'Muhammad Azizul Hakim'],
    ['Based in', 'Jashore, Bangladesh'],
    ['Experience', '2+ years'],
    ['Email', 'hakimcolor777@gmail.com', 'mailto:hakimcolor777@gmail.com'],
  ];
  const languages = [
    ['Bangla', 'Native', 100],
    ['English', 'Professional', 80],
    ['Hindi', 'Conversational', 55],
    ['Urdu', 'Basic', 30],
  ];
  const focus = [
    {
      icon: HiOutlineCodeBracket,
      title: 'Full stack apps',
      text: 'React, Next.js, Node.js and Express, with dashboards and multi-role auth',
    },
    {
      icon: HiOutlineCircleStack,
      title: 'APIs and databases',
      text: 'REST APIs, JWT and Firebase auth, MongoDB and PostgreSQL design',
    },
    {
      icon: HiOutlineShoppingBag,
      title: 'WordPress stores',
      text: 'Elementor and WooCommerce sites for clients who sell online',
    },
  ];

  return (
    <section id="about" className={SECTION}>
      <SectionHeader
        index="01"
        title="About"
        intro={
          <>
            Code that loads fast, reads clearly and{' '}
            keeps working after launch
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
        {/* Story + what I do */}
        <div className="flex flex-col gap-6">
          <div className={`${CARD} p-6 md:p-8`}>
            <p className="text-xl leading-9 text-white md:text-2xl md:leading-10">
              I&apos;m Muhammad Azizul Hakim, a{' '}
              <span className="text-accent">full stack developer</span> who builds web apps that
              are fast, easy to maintain and keep working after launch.
            </p>
            <div className="mt-6 space-y-4 leading-8 text-fg-2">
              <p>
                I work with JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB,
                PostgreSQL and SQL. Whether it&apos;s a full-stack app, an API or a marketing site,
                I care about speed, clean code and the details people notice.
              </p>
              <p>
                I&apos;m always learning, and I work best with people who communicate clearly.
                Search &ldquo;hakimcolor&rdquo; on any
                platform and you&apos;ll find me.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            {focus.map(({ icon: Icon, title, text }) => (
              <li key={title} className={`${CARD} ${CARD_HOVER} p-5`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-fg-2">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Facts + languages */}
        <aside className={`${CARD} relative overflow-hidden p-6 md:p-7`}>
                    <h3 className="text-sm font-medium text-fg-2">Quick facts</h3>
          <dl className="mt-3 divide-y divide-white/[0.08]">
            {facts.map(([label, value, href]) => (
              <div key={label} className="flex flex-col gap-1 py-3.5">
                <dt className="text-xs text-fg-3">{label}</dt>
                <dd className="break-words text-[15px] text-white">
                  {href ? (
                    <a href={href} className="transition-colors hover:text-accent">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 text-sm font-medium text-fg-2">Languages</h3>
          <dl className="mt-4 space-y-4">
            {languages.map(([name, level, pct]) => (
              <div key={name} className="text-sm">
                <div className="flex justify-between">
                  <dt className="text-white">{name}</dt>
                  <dd className="text-fg-3">{level}</dd>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden>
                  <div className="h-full rounded-full bg-white/70" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ── Skills ────────────────────────────────────────── */
/* wide: spans two columns on large screens, so rows fill without gaps */
const SKILLS = [
  {
    title: 'Frontend',
    wide: true,
    color: '#22C55E',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'DaisyUI'],
  },
  { title: 'Backend', color: '#22C55E', skills: ['Node.js', 'Express.js', 'Firebase', 'Prisma', 'SQL'] },
  { title: 'Databases', color: '#22C55E', skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'NoSQL'] },
  {
    title: 'Tools',
    wide: true,
    color: '#22C55E',
    skills: ['VS Code', 'Git', 'GitHub', 'npm', 'Docker', 'Postman', 'Beekeeper Studio', 'CI/CD'],
  },
  { title: 'WordPress', color: '#22C55E', skills: ['WordPress', 'Elementor', 'WooCommerce'] },
  { title: 'Payments and hosting', wide: true, color: '#22C55E', skills: ['Stripe', 'SSLCommerz', 'Vercel', 'Netlify'] },
]

function SkillChip({ name }) {
  return (
    <li
      className="group inline-flex h-10 items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] pl-1.5 pr-4 text-sm text-fg-2 transition-[transform,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:text-fg"
    >
      <TechIcon name={name} />
      {name}
    </li>
  );
}

function Skills() {
  return (
    <section id="skills" className={SECTION}>
      <SectionHeader
        index="02"
        title="Skills"
        intro="The tools I use day to day, grouped by where they sit in a project"
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {SKILLS.map(({ title, skills, wide, color }) => (
          <div
            key={title}
            className={`${CARD} ${CARD_HOVER} relative overflow-hidden p-5 sm:p-6 ${wide ? 'lg:col-span-2' : ''}`}
            style={{ '--c': `${color}aa` }}
          >
            <div className="mb-5 flex items-baseline justify-between">
              <h3 className="flex items-center gap-2 text-base font-medium text-fg">
                
                {title}
              </h3>
              <span className="font-mono text-xs tabular-nums text-fg-3">
                {String(skills.length).padStart(2, '0')}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map((name) => (
                <SkillChip key={name} name={name} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Experience and Education ──────────────────────── */
/* One timeline column: a vertical line with a dot per entry */
function Timeline({ heading, icon: Icon, items, id }) {
  return (
    <div id={id} className={`${CARD} scroll-mt-24 p-6 md:p-8`}>
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="text-xl font-semibold tracking-[-0.01em] text-white">{heading}</h3>
      </div>

      <ol className="relative space-y-10 border-l border-white/10 pl-7">
        {items.map(({ title, place, period, live, bullets, text }) => (
          <li key={title} className="relative">
            <span
              className={`absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-[#0B0B0B] ${
                live ? 'bg-accent' : 'bg-white/40'
              }`}
              aria-hidden
            />
            <p className="flex items-center gap-2 font-mono text-xs tabular-nums text-fg-3">
              {period}
              {live && <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[10px] text-accent">Current</span>}
            </p>
            <h4 className="mt-2 text-lg font-semibold text-white">{title}</h4>
            <p className="mt-0.5 text-sm text-fg-3">{place}</p>
            {text && <p className="mt-3 text-[15px] leading-7 text-fg-2">{text}</p>}
            {bullets && (
              <ul className="mt-3 space-y-2 text-[15px] leading-7 text-fg-2">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-white/50" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

const EXPERIENCE = [
  {
    title: 'Freelance full stack developer',
    place: 'Self-employed',
    period: '2023 – now',
    live: true,
    bullets: [
      'Building responsive full-stack applications with user dashboards and multi-role authentication',
      'Designing databases for clients with MongoDB, PostgreSQL and NeonDB',
      'Building WordPress sites with Elementor and WooCommerce, including custom theme work',
    ],
  },
  {
    title: 'Full stack web development training',
    place: 'Programming Hero',
    period: '2024 – 2025',
    bullets: [
      'Intensive full-stack training focused on system architecture and API design',
      'Relational and non-relational databases (PostgreSQL, MongoDB) and deployment pipelines',
      'Built and deployed projects with React, Node.js, Express, Firebase and JWT',
    ],
  },
];

const EDUCATION = [
  {
    title: 'BBA in Management',
    place: 'National University, Bangladesh',
    period: '2023 – 2027',
    live: true,
    text: 'Currently studying for a Bachelor of Business Administration in Management.',
  },
  {
    title: 'Full stack certification',
    place: 'Programming Hero',
    period: '2025',
    text: 'Bootcamp covering MERN stack development and deployment.',
  },
];

function Journey() {
  return (
    <section id="experience" className={SECTION}>
      <SectionHeader index="03" title="Experience and education" intro="Where I have been building and learning" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Timeline heading="Experience" icon={HiOutlineBriefcase} items={EXPERIENCE} />
        <Timeline id="education" heading="Education" icon={HiOutlineAcademicCap} items={EDUCATION} />
      </div>
    </section>
  );
}

/* ── FAQ ───────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(0);
  const faqs = [
    {
      q: 'Why should you hire me?',
      a: 'I work across the whole stack — MERN, TypeScript, PostgreSQL — and I can also build and run WordPress sites. I write code that is easy to maintain, I care about responsive layouts and usability, and I keep your business goals in mind, not just the task in front of me.',
    },
    {
      q: 'Can you help with an e-commerce site?',
      a: 'Yes. I build online stores with React or Next.js, or with WordPress and WooCommerce. I pay attention to page speed, SEO, the mobile layout, payment integration and a checkout people actually finish.',
    },
    {
      q: 'How do you approach a new project?',
      a: 'I start by understanding what you want to achieve, then pick the simplest setup that will hold up. I use TypeScript, Prisma and PostgreSQL when a project needs to last, and I document what I build.',
    },
    {
      q: 'What does your delivery process look like?',
      a: 'Five steps: requirements, design mockups for your approval, development with regular updates, testing, and finally deployment and handoff. You know where things stand at every step.',
    },
  ];

  return (
    <section id="faq" className={SECTION}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start lg:gap-16">
        <SectionHeader index="04" title="Questions" intro="What clients usually ask before we start" />
        <div className="border-b border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-line">
                <button
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 font-mono text-xs tabular-nums text-fg-3"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-lg transition-colors ${isOpen ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
                    >
                      {f.q}
                    </span>
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform ${isOpen ? 'rotate-45 border-white/20 text-white' : 'border-line text-fg-2'}`}
                    aria-hidden
                  >
                    <HiPlus className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && <p className="max-w-2xl pb-6 pl-12 leading-relaxed text-fg-2">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
