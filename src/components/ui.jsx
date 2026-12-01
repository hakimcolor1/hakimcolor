/* Shared building blocks */

export const CONTAINER = 'mx-auto w-[96%] max-w-[96%] px-2 md:w-[90%] md:max-w-[90%] md:px-0';

export const SECTION = `${CONTAINER} reveal py-16 md:py-20`;

export function SectionHeader({ index, title, intro, action }) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        {index && (
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 font-mono text-xs text-fg-2 backdrop-blur">
            <span className="rounded-full bg-gradient-to-r from-[#22C55E] to-[#22C55E] px-2 py-0.5 font-medium tabular-nums text-bg-deep">
              {index}
            </span>
            {title}
          </p>
        )}
        <h2 className="text-fade text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl md:leading-[1.08]">
          {intro ? intro : title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function LiveDot({ className = '' }) {
  return (
    <span className={`relative inline-flex h-2 w-2 shrink-0 ${className}`} aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

export function QuietLink({ href, children, external = true }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group inline-flex h-10 items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm text-fg-2 transition-colors hover:border-white/20 hover:text-fg md:self-auto"
    >
      {children}
      <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        ↗&#xFE0E;
      </span>
    </a>
  );
}

export const BTN_PRIMARY =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#22C55E] px-6 text-sm font-semibold text-bg-deep shadow-[0_10px_40px_-10px_rgba(34,197,94,0.8)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-10px_rgba(34,197,94,0.9)] active:translate-y-0';

export const BTN_SECONDARY =
  'inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-6 text-sm font-medium text-fg backdrop-blur transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]';

/* Glassy card */
export const CARD =
  'spot rounded-2xl border border-white/[0.08] bg-[#171717]/70 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]';

/* Card that lifts on hover */
export const CARD_HOVER =
  'transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]';
