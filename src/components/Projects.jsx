import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import { TechIcon } from './tech';
import { SECTION, SectionHeader, LiveDot, QuietLink } from './ui';

const FRAME_CARD =
  'group/card rounded-[22px] border border-white/[0.08] bg-[#11141c]/70 p-2 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-[color:var(--c)] hover:shadow-[0_30px_80px_-30px_var(--c)]';

const projects = [
  {
    title: 'Local Chef Bazaar',
    description:
      'A local chef bazaar app where admins manage users, chefs upload food, and users order meals with JWT authentication and real-time updates.',
    image: '/localchefBzer_hakimcolor.png',
    liveUrl: 'https://localchefbazaarbyhakimcolor.netlify.app/',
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

/* What kind of product each one is */
const COLOR = {
  'Local Chef Bazaar': '#FF7A45',
  FixItNow: '#4F8CFF',
  'Finance Management App': '#3DD68C',
  'Community Cleanliness': '#2EC4B6',
  'Winter Pet Care': '#B58CFF',
};

const CATEGORY = {
  'Local Chef Bazaar': 'Marketplace',
  FixItNow: 'Service marketplace',
  'Finance Management App': 'Personal finance',
  'Community Cleanliness': 'Community platform',
  'Winter Pet Care': 'Booking site',
};

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* The screenshot inside a quiet browser frame that shows the real address */
function BrowserFrame({ project, priority, sizes }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      className="group block rounded-xl border border-line bg-bg-deep transition-colors hover:border-line-strong"
    >
      <div className="flex h-9 items-center gap-3 border-b border-line px-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
        </span>
        <span className="flex h-6 min-w-0 flex-1 items-center gap-2 rounded-md bg-card px-2.5 font-mono text-[11px] text-fg-3">
          <LiveDot />
          <span className="truncate">{hostOf(project.liveUrl)}</span>
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-b-xl">
        <Image
          src={project.image}
          alt={`${project.title} — ${CATEGORY[project.title] || 'web app'} built by Muhammad Azizul Hakim`}
          fill
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
        />
      </div>
    </a>
  );
}

function Meta({ project, index }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs">
      <span className="tabular-nums text-fg-3">{String(index + 1).padStart(2, '0')}</span>
      <span
        className="rounded-md px-2 py-0.5"
        style={{ color: COLOR[project.title], backgroundColor: `${COLOR[project.title]}1a` }}
      >
        {CATEGORY[project.title] || 'Web app'}
      </span>
    </p>
  );
}

function Tags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
      {tags.map((t) => (
        <li
          key={t}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-bg/60 pl-1 pr-2 text-xs text-fg-2"
        >
          <TechIcon name={t} size="sm" />
          <span className="pl-0.5">{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Links({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-bg-deep transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
        style={{ background: `linear-gradient(90deg, ${COLOR[project.title]}, #ffffff)` }}
      >
        Visit site <span aria-hidden>↗&#xFE0E;</span>
      </a>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg"
        >
          <FaGithub className="h-4 w-4" aria-hidden />
          Source
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className={SECTION}>
      <SectionHeader
        index="06"
        title="Projects"
        intro="Things I've designed, built and shipped. Every one is live, so click through and use it"
        action={<QuietLink href="https://github.com/hakimcolor1">More on GitHub</QuietLink>}
      />

      {/* Featured */}
      <article
        style={{ '--c': `${COLOR[featured.title]}99`, backgroundImage: `linear-gradient(135deg, ${COLOR[featured.title]}12, transparent 50%)` }}
        className={`${FRAME_CARD} grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10`}>
        <div className="lg:col-span-7">
          <BrowserFrame project={featured} priority sizes="(max-width: 1024px) 100vw, 640px" />
        </div>
        <div className="flex min-w-0 flex-col gap-5 px-4 pb-4 lg:col-span-5 lg:px-0 lg:pb-0 lg:pr-6">
          <Meta project={featured} index={0} />
          <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg md:text-3xl">
            {featured.title}
          </h3>
          <p className="leading-relaxed text-fg-2">{featured.description}</p>
          <Tags tags={featured.tags} />
          <div className="pt-1">
            <Links project={featured} />
          </div>
        </div>
      </article>

      {/* The rest */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {rest.map((p, i) => (
          <article
            key={p.title}
            style={{ '--c': `${COLOR[p.title]}99`, backgroundImage: `linear-gradient(180deg, ${COLOR[p.title]}12, transparent 45%)` }}
            className={`${FRAME_CARD} flex flex-col`}
          >
            <BrowserFrame project={p} sizes="(max-width: 768px) 100vw, 520px" />
            <div className="flex flex-1 flex-col gap-4 px-4 pb-4 pt-5">
              <Meta project={p} index={i + 1} />
              <h3 className="text-xl font-medium tracking-[-0.015em] text-fg">{p.title}</h3>
              <p className="leading-relaxed text-fg-2">{p.description}</p>
              <Tags tags={p.tags} />
              <div className="mt-auto pt-2">
                <Links project={p} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
