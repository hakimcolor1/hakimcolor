import { TECH } from './tech';

const ITEMS = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL',
  'Prisma', 'Tailwind CSS', 'Firebase', 'Docker', 'Git', 'Stripe', 'WordPress', 'Elementor',
  'WooCommerce', 'Vercel', 'Netlify', 'Postman',
];

/* An endless strip of the stack, in brand colours. Pauses on hover. */
export default function TechMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="mask-x relative overflow-hidden border-y border-white/[0.06] bg-white/[0.02] py-6">
      <ul className="marquee flex w-max gap-4" aria-label="Technologies I use">
        {row.map((name, i) => {
          const [Icon] = TECH[name];
          const color = '#22C55E';
          return (
            <li
              key={i}
              aria-hidden={i >= ITEMS.length}
              className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-[#171717]/80 py-2 pl-2 pr-5"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: `${color}22`, color, boxShadow: `0 0 24px -6px ${color}` }}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="whitespace-nowrap text-sm font-medium text-fg-2">{name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
