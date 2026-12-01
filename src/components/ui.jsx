/* Shared, deliberately plain building blocks. */

export const CONTAINER = 'mx-auto w-[96%] max-w-[96%] px-2 md:w-[90%] md:max-w-[90%] md:px-0';

export const SECTION = `${CONTAINER} py-20 md:py-28`;

export function SectionHeader({ index, title, intro, action }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {index && (
          <p className="mb-4 font-mono text-xs tabular-nums text-fg-3">
            <span className="text-accent">{index}</span>
            <span className="mx-2 text-line-strong">/</span>
            <span>{title}</span>
          </p>
        )}
        <h2 className="text-3xl font-medium tracking-[-0.025em] text-fg md:text-[2.75rem] md:leading-[1.1]">
          {intro ? intro : title}
        </h2>
      </div>
      {action}
    </div>
  );
}

/* Signature: a small green dot for things that are live right now */
export function LiveDot({ className = '' }) {
  return (
    <span
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent ${className}`}
      aria-hidden
    />
  );
}

export function QuietLink({ href, children, external = true }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="inline-flex items-center gap-1.5 text-sm text-fg-2 transition-colors hover:text-fg"
    >
      {children}
      <span aria-hidden>↗&#xFE0E;</span>
    </a>
  );
}

export const BTN_PRIMARY =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-bg-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-colors hover:bg-accent-hover active:scale-[0.98]';

export const BTN_SECONDARY =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-raised px-5 text-sm font-medium text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:bg-[#222735] active:scale-[0.98]';

export const CARD = 'rounded-2xl border border-line bg-card';
