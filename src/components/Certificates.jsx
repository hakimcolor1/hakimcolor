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
        index="06"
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
              className={`${CARD} ${CARD_HOVER} group flex h-full items-center gap-5 p-5`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
                <HiOutlineAcademicCap className="h-6 w-6" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold tracking-[-0.01em] text-white">{c.title}</span>
                <span className="mt-1 block text-sm text-fg-3">
                  {c.issuer} · {c.category}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end gap-2">
                <span className="font-mono text-xs tabular-nums text-fg-3">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-fg-3 transition-colors group-hover:text-white" aria-hidden>
                  ↗&#xFE0E;
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
