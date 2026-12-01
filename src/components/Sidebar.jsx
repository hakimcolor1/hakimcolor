'use client';
import { useState, useEffect } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaArrowUp,
  FaXTwitter,
  FaInstagram,
} from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { useLenis } from './useLenis';

/* Official brand colours, kept on request. Quiet tiles, no glow. */
const SOCIAL_LINKS = [
  { href: 'https://github.com/hakimcolor1', icon: FaGithub, label: 'GitHub', color: '#ededed' },
  { href: 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7', icon: FaLinkedin, label: 'LinkedIn', color: '#0A66C2' },
  { href: 'https://x.com/hakimcolor', icon: FaXTwitter, label: 'X', color: '#ededed' },
  { href: 'https://www.instagram.com/hakim.color/', icon: FaInstagram, label: 'Instagram', color: '#E4405F' },
  { href: 'https://www.facebook.com/hakimcolorofficial', icon: FaFacebook, label: 'Facebook', color: '#1877F2' },
  { href: 'https://wa.me/8801818777856', icon: FaWhatsapp, label: 'WhatsApp', color: '#25D366' },
  { href: 'mailto:hakimcolor777@gmail.com', icon: MdEmail, label: 'Email', color: '#EA4335', mail: true },
];

export default function Sidebar() {
  const [percent, setPercent] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 0.9 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop rail */}
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-24 flex-col items-center justify-center gap-2 border-r border-white/[0.06] bg-[#000000]/70 pt-16 backdrop-blur-xl md:flex">
        {SOCIAL_LINKS.map(({ href, icon: Icon, label, color, mail }) => (
          <a
            key={label}
            href={href}
            target={mail ? undefined : '_blank'}
            rel={mail ? undefined : 'noopener noreferrer'}
            aria-label={label}
            title={label}
            className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-raised"
            style={{ color }}
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}

        <div className="my-4 h-px w-8 bg-line" />

        <button
          onClick={toTop}
          aria-label="Back to top"
          className="flex h-11 w-11 flex-col items-center justify-center rounded-lg text-fg-3 transition-colors hover:bg-raised hover:text-fg"
        >
          <FaArrowUp className="h-3.5 w-3.5" />
          <span className="mt-1 font-mono text-[10px] tabular-nums">{percent}%</span>
        </button>
      </aside>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.06] bg-[#000000]/85 backdrop-blur-xl md:hidden">
        <div className="h-0.5 w-full bg-raised">
          <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          {SOCIAL_LINKS.map(({ href, icon: Icon, label, color, mail }) => (
            <a
              key={label}
              href={href}
              target={mail ? undefined : '_blank'}
              rel={mail ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg active:bg-raised"
              style={{ color }}
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <button
            onClick={toTop}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-fg-3 active:bg-raised"
          >
            <FaArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
