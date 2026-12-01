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
  HTML5: [SiHtml5, '#E34F26'],
  CSS3: [SiCss3, '#2965F1'],
  JavaScript: [SiJavascript, '#F7DF1E'],
  TypeScript: [SiTypescript, '#3178C6'],
  React: [SiReact, '#61DAFB'],
  'Next.js': [SiNextdotjs, '#FFFFFF'],
  'Tailwind CSS': [SiTailwindcss, '#06B6D4'],
  Bootstrap: [SiBootstrap, '#7952B3'],
  DaisyUI: [SiDaisyui, '#1AD1A5'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  'Express.js': [SiExpress, '#FFFFFF'],
  Express: [SiExpress, '#FFFFFF'],
  Firebase: [SiFirebase, '#FFCA28'],
  Prisma: [SiPrisma, '#FFFFFF'],
  SQL: [VscDatabase, '#00A2E8'],
  MongoDB: [SiMongodb, '#47A248'],
  PostgreSQL: [SiPostgresql, '#4169E1'],
  MySQL: [SiMysql, '#4479A1'],
  NoSQL: [VscDatabase, '#13AA52'],
  'VS Code': [TbBrandVscode, '#007ACC'],
  Git: [SiGit, '#F05032'],
  GitHub: [SiGithub, '#FFFFFF'],
  npm: [SiNpm, '#CB3837'],
  Docker: [SiDocker, '#2496ED'],
  Postman: [SiPostman, '#FF6C37'],
  'Beekeeper Studio': [SiBeekeeperstudio, '#FAD83B'],
  'CI/CD': [SiGithubactions, '#2088FF'],
  WordPress: [SiWordpress, '#21759B'],
  Elementor: [SiElementor, '#E2498A'],
  WooCommerce: [SiWoocommerce, '#96588A'],
  Stripe: [SiStripe, '#635BFF'],
  SSLCommerz: [MdPayment, '#2F80ED'],
  Vercel: [SiVercel, '#FFFFFF'],
  Netlify: [SiNetlify, '#00C7B7'],
  Zod: [SiZod, '#3E67B1'],
  'Chart.js': [SiChartdotjs, '#FF6384'],
  JWT: [SiJsonwebtokens, '#FB015B'],
  'Framer Motion': [SiFramer, '#0055FF'],
};

/* A brand icon on a faint tile of its own colour */
export function TechIcon({ name, size = 'md' }) {
  const entry = TECH[name];
  if (!entry) return null;
  const [Icon, color] = entry;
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
