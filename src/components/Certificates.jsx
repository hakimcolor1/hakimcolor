import { HiOutlineAcademicCap } from 'react-icons/hi2';
import { SECTION, SectionHeader, QuietLink, CARD, CARD_HOVER } from './ui';

const DRIVE_LINK =
  'https://drive.google.com/drive/u/0/folders/19dU9Cn9CHqMgTUnqh-6ijrICSktL0LQ7';

const ISSUER_COLOR = {
  Grameenphone: '#22C55E',
  'Programming Hero': '#22C55E',
  'Codeman BD': '#22C55E',
};

const certificates = [
  { title: 'AI Workflows & Agents', issuer: 'Grameenphone', category: 'AI and agents' },
  { title: 'GenAI and Prompt Engineering', issuer: 'Grameenphone', category: 'Generative AI' },
  { title: 'Skill Development', issuer: 'Programming Hero', category: 'Full stack development' },
  { title: 'WordPress Elementor', issuer: 'Codeman BD', category: 'CMS and design' },
];

export default function Certificates() {
  return (
    <section id="certificates" className={SECTION}>
      <SectionHeader
        index="07"
        title="Certificates"
        intro="Courses I've completed alongside client work"
        action={<QuietLink href={DRIVE_LINK}>All originals on Google Drive</QuietLink>}
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <li key={c.title}>
            <a
              href={DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundImage: `linear-gradient(135deg, ${ISSUER_COLOR[c.issuer]}1c, transparent 60%)` }}
              className={`${CARD} ${CARD_HOVER} group flex h-full flex-col justify-between gap-10 p-6`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <HiOutlineAcademicCap className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-fg-3">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </span>
                <span className="text-sm text-fg-3 transition-colors group-hover:text-fg" aria-hidden>
                  ↗&#xFE0E;
                </span>
              </div>
              <div>
                <h3 className="text-xl tracking-[-0.01em] text-fg">{c.title}</h3>
                <p className="mt-2 text-sm text-fg-2">
                  {c.issuer}
                  <span className="text-fg-3"> · {c.category}</span>
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
