'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/hakimcolor1',
    icon: FaGithub,
    label: 'GitHub',
    color: 'text-slate-400 hover:text-white',
  },
  {
    href: 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7',
    icon: FaLinkedin,
    label: 'LinkedIn',
    color: 'text-blue-400',
  },
  {
    href: 'https://x.com/hakimcolor',
    icon: FaXTwitter,
    label: 'X',
    color: 'text-slate-400 hover:text-white',
  },
  {
    href: 'https://www.instagram.com/hakim.color/',
    icon: FaInstagram,
    label: 'Instagram',
    color: 'text-pink-500',
  },
  {
    href: 'https://www.facebook.com/hakimcolorofficial',
    icon: FaFacebook,
    label: 'Facebook',
    color: 'text-blue-500',
  },
  {
    href: 'https://wa.me/8801818777856',
    icon: FaWhatsapp,
    label: 'WhatsApp',
    color: 'text-green-500',
  },
  {
    href: 'mailto:hakimcolor777@gmail.com',
    icon: MdEmail,
    label: 'Email',
    color: 'text-red-400',
    mail: true,
  },
];

export default function Sidebar() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      setScrollPercent(percent);
      setShowScrollTop(percent > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.5 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col items-center justify-center w-24 gap-3 fixed left-0 top-0 h-full z-40 bg-background-dark/50 backdrop-blur-sm border-r border-white/10 pt-16">
        {/* Scroll Progress */}
        <div className="relative w-12 h-12 mb-2">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#1e293b"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#22c55e"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={125.7}
              strokeDashoffset={125.7 - (125.7 * scrollPercent) / 100}
              style={{ transition: 'stroke-dashoffset 0.15s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-bold text-green-500">
              {scrollPercent}%
            </span>
          </div>
        </div>

        <div className="h-px w-8 bg-slate-700" />

        {SOCIAL_LINKS.map(({ href, icon: Icon, label, color, mail }) => (
          <Link
            key={label}
            href={href}
            target={mail ? undefined : '_blank'}
            aria-label={label}
            className={`p-2.5 rounded-full bg-surface-dark hover:bg-slate-700 transition-all hover:scale-110 ${color}`}
          >
            <Icon className="w-4 h-4" />
          </Link>
        ))}

        <div className="h-12 w-px bg-gradient-to-b from-slate-700 to-transparent mt-1" />

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25"
            >
              <FaArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </aside>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0b1120] border-t border-slate-800/50">
        <div className="h-0.5 bg-slate-800 w-full">
          <div
            className="h-full bg-green-500 transition-all duration-150"
            style={{ width: `${scrollPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-xs font-bold text-green-500 w-8">
            {scrollPercent}%
          </span>

          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label, color, mail }) => (
              <Link
                key={label}
                href={href}
                target={mail ? undefined : '_blank'}
                aria-label={label}
                className={`p-1.5 rounded-lg bg-surface-dark active:scale-95 ${color}`}
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          <AnimatePresence>
            {showScrollTop ? (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="p-1.5 rounded-lg bg-green-500 text-white"
              >
                <FaArrowUp className="w-4 h-4" />
              </motion.button>
            ) : (
              <div className="w-7" />
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
