const LINKS = [
  ['GitHub', 'https://github.com/hakimcolor1', '#FFFFFF'],
  ['LinkedIn', 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7', '#3B8FE0'],
  ['X', 'https://x.com/hakimcolor', '#FFFFFF'],
  ['Instagram', 'https://www.instagram.com/hakim.color/', '#E4405F'],
  ['Facebook', 'https://www.facebook.com/hakimcolorofficial', '#4C8DF6'],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative mt-8 bg-bg-deep"
      style={{ backgroundImage: 'radial-gradient(60% 80% at 15% 0%, rgba(61,214,140,0.10), transparent 70%)' }}
    >
      <span
        className="absolute inset-x-0 top-0 h-0.5"
        style={{ background: 'linear-gradient(90deg, #3DD68C, #4F8CFF, #B45CFF, #E2498A, #FF9F1C)' }}
        aria-hidden
      />
      <div className="mx-auto w-[96%] px-2 md:w-[90%] md:px-0">
        <div className="py-20 md:py-28">
          <p className="text-fg-2">Have a project in mind?</p>
          <a
            href="mailto:hakimcolor777@gmail.com"
            className="mt-4 inline-block break-all font-medium tracking-[-0.03em] text-accent underline decoration-accent/30 decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-accent"
            style={{ fontSize: 'clamp(1.375rem, 5.2vw, 3.75rem)' }}
          >
            hakimcolor777@gmail.com
          </a>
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
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden />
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
