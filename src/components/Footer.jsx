const LINKS = [
  ['GitHub', 'https://github.com/hakimcolor1'],
  ['LinkedIn', 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7'],
  ['X', 'https://x.com/hakimcolor'],
  ['Instagram', 'https://www.instagram.com/hakim.color/'],
  ['Facebook', 'https://www.facebook.com/hakimcolorofficial'],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-line bg-bg-deep">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="py-20 md:py-28">
          <p className="text-fg-2">Have a project in mind?</p>
          <a
            href="mailto:hakimcolor777@gmail.com"
            className="mt-4 inline-block break-all font-medium tracking-[-0.03em] text-fg underline decoration-line decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-accent"
            style={{ fontSize: 'clamp(1.375rem, 5.2vw, 3.75rem)' }}
          >
            hakimcolor777@gmail.com
          </a>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-fg-3">© {year} Muhammad Azizul Hakim</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LINKS.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-2 transition-colors hover:text-fg"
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
