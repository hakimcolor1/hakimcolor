'use client';
import { useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const NAV = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certificates' },
];

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="hakimcolor — back to top">
      <svg viewBox="0 0 100 100" className="h-8 w-8 rounded-md bg-card p-1" aria-hidden>
        <rect x="5" y="10" width="12" height="80" fill="#E31B23" />
        <rect x="17" y="40" width="12" height="20" fill="#FFFFFF" />
        <rect x="29" y="10" width="12" height="80" fill="#0891B2" />
        <rect x="50" y="10" width="12" height="80" fill="#ededed" />
        <polygon points="62,50 95,10 80,10 62,35" fill="#ededed" />
        <polygon points="62,50 95,90 80,90 62,65" fill="#ededed" />
      </svg>
      <span className="text-base font-medium text-fg">hakimcolor</span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 120;
      let current = '';
      for (const { href } of NAV) {
        const el = document.getElementById(href.slice(1));
        if (el && el.offsetTop <= y) current = href;
      }
      const contact = document.getElementById('contact');
      if (contact && contact.offsetTop <= y) current = '#contact';
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-xl">
      <div className="flex h-16 items-center md:pl-24">
        <div className="mx-auto flex w-[96%] items-center justify-between px-2 md:w-[90%] md:px-0">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active === href ? 'bg-white/[0.06] text-white' : 'text-fg-2 hover:text-fg'
                }`}
              >
                {name}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 inline-flex h-9 items-center rounded-lg bg-accent px-4 text-sm font-medium text-black transition-colors hover:bg-accent-hover"
            >
              Contact
            </a>
          </nav>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-fg transition-colors hover:bg-raised md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-bg px-6 py-3 md:hidden" aria-label="Mobile">
          {[...NAV, { name: 'Contact', href: '#contact' }].map(({ name, href }) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-3 text-base transition-colors ${
                active === href ? 'bg-white/[0.06] text-white' : 'text-fg-2 hover:text-fg'
              }`}
            >
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
