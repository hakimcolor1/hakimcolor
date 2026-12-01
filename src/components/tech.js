/* Real brand marks and their official colours, in one place.
   Dark brand colours (Next.js, Express, Vercel…) use white so they read on ink. */
import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiBootstrap, SiDaisyui, SiNodedotjs, SiExpress, SiFirebase, SiPrisma, SiMongodb,
  SiPostgresql, SiMysql, SiGit, SiGithub, SiNpm, SiDocker, SiPostman, SiBeekeeperstudio,
  SiGithubactions, SiWordpress, SiElementor, SiWoocommerce, SiStripe, SiVercel, SiNetlify,
  SiZod, SiChartdotjs, SiJsonwebtokens, SiFramer,
} from 'react-icons/si';
import { TbBrandVscode } from 'react-icons/tb';
import { VscDatabase } from 'react-icons/vsc';
import { MdPayment } from 'react-icons/md';

export const TECH = {
  HTML5: [SiHtml5, '#22C55E'],
  CSS3: [SiCss3, '#22C55E'],
  JavaScript: [SiJavascript, '#FFFFFF'],
  TypeScript: [SiTypescript, '#22C55E'],
  React: [SiReact, '#22C55E'],
  'Next.js': [SiNextdotjs, '#FFFFFF'],
  'Tailwind CSS': [SiTailwindcss, '#22C55E'],
  Bootstrap: [SiBootstrap, '#22C55E'],
  DaisyUI: [SiDaisyui, '#22C55E'],
  'Node.js': [SiNodedotjs, '#22C55E'],
  'Express.js': [SiExpress, '#FFFFFF'],
  Express: [SiExpress, '#FFFFFF'],
  Firebase: [SiFirebase, '#22C55E'],
  Prisma: [SiPrisma, '#FFFFFF'],
  SQL: [VscDatabase, '#22C55E'],
  MongoDB: [SiMongodb, '#22C55E'],
  PostgreSQL: [SiPostgresql, '#22C55E'],
  MySQL: [SiMysql, '#22C55E'],
  NoSQL: [VscDatabase, '#22C55E'],
  'VS Code': [TbBrandVscode, '#22C55E'],
  Git: [SiGit, '#22C55E'],
  GitHub: [SiGithub, '#FFFFFF'],
  npm: [SiNpm, '#22C55E'],
  Docker: [SiDocker, '#22C55E'],
  Postman: [SiPostman, '#22C55E'],
  'Beekeeper Studio': [SiBeekeeperstudio, '#FFFFFF'],
  'CI/CD': [SiGithubactions, '#22C55E'],
  WordPress: [SiWordpress, '#22C55E'],
  Elementor: [SiElementor, '#22C55E'],
  WooCommerce: [SiWoocommerce, '#22C55E'],
  Stripe: [SiStripe, '#22C55E'],
  SSLCommerz: [MdPayment, '#22C55E'],
  Vercel: [SiVercel, '#FFFFFF'],
  Netlify: [SiNetlify, '#22C55E'],
  Zod: [SiZod, '#22C55E'],
  'Chart.js': [SiChartdotjs, '#22C55E'],
  JWT: [SiJsonwebtokens, '#22C55E'],
  'Framer Motion': [SiFramer, '#22C55E'],
};

/* A brand icon on a faint tile of its own colour */
export function TechIcon({ name, size = 'md' }) {
  const entry = TECH[name];
  if (!entry) return null;
  const [Icon] = entry;
  const color = '#22C55E';
  const box = size === 'sm' ? 'h-5 w-5 rounded-[5px]' : 'h-7 w-7 rounded-md';
  const icon = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  return (
    <span
      className={`flex shrink-0 items-center justify-center ${box}`}
      style={{ backgroundColor: `${color}1f`, color }}
      aria-hidden
    >
      <Icon className={icon} />
    </span>
  );
}

export const techColor = (name) => TECH[name]?.[1];
