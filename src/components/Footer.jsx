const LINKS = [
  ['GitHub', 'https://github.com/hakimcolor1', '#22C55E'],
  ['LinkedIn', 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7', '#22C55E'],
  ['X', 'https://x.com/hakimcolor', '#22C55E'],
  ['Instagram', 'https://www.instagram.com/hakim.color/', '#22C55E'],
  ['Facebook', 'https://www.facebook.com/hakimcolorofficial', '#22C55E'],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative mt-8 border-t border-white/[0.06] bg-bg-deep"
    >
      <div className="mx-auto w-[96%] px-2 md:w-[90%] md:px-0">
        <div className="py-16 md:py-24">
          <div className="spot relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0B0B0B]/80 px-6 py-12 text-center md:px-12 md:py-20">
            <p className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-fg-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              Available for new projects
            </p>
            <h2
              className="relative mx-auto mt-6 max-w-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-white"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              Have a project in mind? <span className="text-accent">Let&apos;s build it</span>
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-fg-2">
              Tell me what you need and I&apos;ll get back to you by email or WhatsApp
            </p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:hakimcolor777@gmail.com"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-black transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5"
              >
                Email me <span aria-hidden>→</span>
              </a>
              <a
                href="https://wa.me/8801818777856"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-white transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent"
              >
                WhatsApp
              </a>
            </div>
            <a
              href="mailto:hakimcolor777@gmail.com"
              className="relative mt-8 inline-block break-all font-mono text-sm text-fg-3 transition-colors hover:text-accent"
            >
              hakimcolor777@gmail.com
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-fg-3">© {year} Muhammad Azizul Hakim</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LINKS.map(([label, href, color]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-2 transition-colors hover:text-fg"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
