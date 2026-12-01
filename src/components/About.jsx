'use client';
import { useState } from 'react';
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
import { MdPayment } from 'react-icons/md';
import { TbBrandNextjs, TbBrandVscode } from 'react-icons/tb';
import { VscDatabase } from 'react-icons/vsc';
import { HiPlus } from 'react-icons/hi';
import { SECTION, SectionHeader, LiveDot, CARD } from './ui';

export default function About() {
  return (
    <>
      <AboutMe />
      <Skills />
      <Experience />
      <Education />
      <FAQ />
    </>
  );
}

/* ── About ─────────────────────────────────────────── */
function AboutMe() {
  const facts = [
    ['Name', 'Muhammad Azizul Hakim'],
    ['Based in', 'Jashore, Khulna, Bangladesh'],
    ['Experience', '2+ years'],
    ['Email', 'hakimcolor777@gmail.com', 'mailto:hakimcolor777@gmail.com'],
  ];
  const languages = [
    ['Bangla', 'Native'],
    ['English', 'Professional'],
    ['Hindi', 'Conversational'],
    ['Urdu', 'Basic'],
  ];

  return (
    <section id="about" className={SECTION}>
      <SectionHeader
        index="01"
        title="About"
        intro="Code that loads fast, reads clearly and keeps working after launch"
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div className="max-w-2xl space-y-6 text-lg leading-8 text-fg-2">
          <p>
            <span className="text-fg">I&apos;m Muhammad Azizul Hakim, a full stack developer.</span>{' '}
            I build web applications with JavaScript, TypeScript, React, Next.js, Node.js, Express,
            MongoDB, PostgreSQL and SQL. Most of my work is REST APIs, JWT and Firebase
            authentication, and database design.
          </p>
          <p>
            Whether it&apos;s a full-stack app, an API or a marketing site, I care about the same
            things: it loads fast, it&apos;s easy to maintain, and it keeps working after launch. I
            also build WordPress sites with Elementor and WooCommerce for clients who want to sell
            online.
          </p>
          <p>
            I like clean code, I&apos;m always learning, and I work best with people who
            communicate clearly. Search &ldquo;hakimcolor&rdquo; on any platform and you&apos;ll
            find me.
          </p>
        </div>

        <div className={`${CARD} self-start p-6`}>
          <dl className="divide-y divide-line">
            {facts.map(([label, value, href]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm first:pt-0">
                <dt className="shrink-0 text-fg-3">{label}</dt>
                <dd className="min-w-0 truncate text-right text-fg">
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

          <h3 className="mb-1 mt-8 text-sm text-fg-2">Languages</h3>
          <dl className="divide-y divide-line">
            {languages.map(([name, level]) => (
              <div key={name} className="flex justify-between py-3 text-sm last:pb-0">
                <dt className="text-fg">{name}</dt>
                <dd className="text-fg-3">{level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── Skills ────────────────────────────────────────── */
const SKILLS = [
  {
    title: 'Frontend',
    skills: [
      ['HTML5', FaHtml5],
      ['CSS3', FaCss3Alt],
      ['JavaScript', FaJs],
      ['TypeScript', SiTypescript],
      ['React', FaReact],
      ['Next.js', TbBrandNextjs],
      ['Tailwind CSS', SiTailwindcss],
      ['Bootstrap', FaBootstrap],
      ['DaisyUI', SiDaisyui],
    ],
  },
  {
    title: 'Backend',
    skills: [
      ['Node.js', FaNodeJs],
      ['Express.js', SiExpress],
      ['Firebase', SiFirebase],
      ['Prisma', SiPrisma],
      ['SQL', VscDatabase],
    ],
  },
  {
    title: 'Databases',
    skills: [
      ['MongoDB', SiMongodb],
      ['PostgreSQL', SiPostgresql],
      ['MySQL', SiMysql],
      ['NoSQL', VscDatabase],
    ],
  },
  {
    title: 'Tools',
    skills: [
      ['VS Code', TbBrandVscode],
      ['Git', FaGitAlt],
      ['GitHub', FaGithub],
      ['npm', FaNpm],
      ['Docker', FaDocker],
      ['Postman', SiPostman],
      ['Beekeeper Studio', VscDatabase],
      ['CI/CD', FaGitAlt],
    ],
  },
  {
    title: 'WordPress',
    skills: [
      ['WordPress', FaWordpress],
      ['Elementor', FaElementor],
      ['WooCommerce', SiWoocommerce],
    ],
  },
  {
    title: 'Payments and hosting',
    skills: [
      ['Stripe', SiStripe],
      ['SSLCommerz', MdPayment],
      ['Vercel', SiVercel],
      ['Netlify', SiNetlify],
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className={SECTION}>
      <SectionHeader
        index="02"
        title="Skills"
        intro="The tools I use day to day, grouped by where they sit in a project"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ title, skills }) => (
          <div key={title} className={`${CARD} p-5`}>
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="text-base text-fg">{title}</h3>
              <span className="font-mono text-xs tabular-nums text-fg-3">
                {String(skills.length).padStart(2, '0')}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map(([name, Icon]) => (
                <li
                  key={name}
                  className="inline-flex h-8 items-center gap-2 rounded-lg border border-line bg-raised/60 px-3 text-sm text-fg-2"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-fg-3" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Experience and Education ──────────────────────── */
function TimelineRow({ period, live, title, place, children }) {
  return (
    <div className="grid gap-3 border-t border-line py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
      <p className="flex items-center gap-2 self-start font-mono text-sm tabular-nums text-fg-3 md:h-7">
        {live && <LiveDot />}
        {period}
      </p>
      <div>
        <h3 className="text-xl tracking-[-0.01em] text-fg">{title}</h3>
        <p className="mt-1 text-sm text-fg-2">{place}</p>
        {children}
      </div>
    </div>
  );
}

function Experience() {
  const items = [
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

  return (
    <section id="experience" className={SECTION}>
      <SectionHeader index="03" title="Experience" intro="Where I have been building" />
      <div className="border-b border-line">
        {items.map(({ bullets, ...e }) => (
          <TimelineRow key={e.title} {...e}>
            <ul className="mt-4 space-y-2 leading-relaxed text-fg-2">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-fg-3" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </TimelineRow>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const items = [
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

  return (
    <section id="education" className={SECTION}>
      <SectionHeader index="04" title="Education" intro="Study alongside the work" />
      <div className="border-b border-line">
        {items.map(({ text, ...e }) => (
          <TimelineRow key={e.title} {...e}>
            <p className="mt-4 leading-relaxed text-fg-2">{text}</p>
          </TimelineRow>
        ))}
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
        <SectionHeader index="05" title="Questions" intro="What clients usually ask before we start" />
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
                  <span
                    className={`text-lg transition-colors ${isOpen ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-fg-2 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden
                  >
                    <HiPlus className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && <p className="max-w-2xl pb-6 leading-relaxed text-fg-2">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
