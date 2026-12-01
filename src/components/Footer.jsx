'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaXTwitter,
  FaInstagram,
} from 'react-icons/fa6';
import { MdEmail, MdArrowOutward } from 'react-icons/md';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-slate-800/50 mt-16 relative z-10">
      <div className="w-[95%] mx-auto py-8">
        {/* big agency CTA */}
        <motion.div
          className="py-14 md:py-20 flex flex-col items-start gap-6 border-b border-slate-800/60 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-slate-500">
            Have an idea?
          </span>
          <a
            href="mailto:hakimcolor777@gmail.com"
            className="group font-title font-extrabold tracking-tight leading-[0.95] text-white hover:text-green-400 transition-colors flex items-center gap-4"
            style={{ fontSize: 'clamp(2.6rem, 8vw, 7rem)' }}
          >
            Let&apos;s talk
            <span
              className="inline-flex items-center justify-center rounded-full bg-green-500 text-black group-hover:rotate-45 transition-transform duration-300"
              style={{ width: '0.8em', height: '0.8em' }}
            >
              <MdArrowOutward style={{ width: '0.5em', height: '0.5em' }} />
            </span>
          </a>
          <a
            href="mailto:hakimcolor777@gmail.com"
            className="font-body text-base md:text-lg text-slate-400 hover:text-white transition-colors border-b border-slate-700 hover:border-green-500 pb-1"
          >
            hakimcolor777@gmail.com
          </a>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-slate-400 text-sm text-center sm:text-left order-2 sm:order-1"
          >
            <p>© {currentYear} Md Azizul Hakim. All rights reserved.</p>
          </motion.div>

          {/* Social Links — scrollable on very small screens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2 order-1 sm:order-2 flex-wrap justify-center"
          >
            {[
              {
                href: 'https://github.com/hakimcolor1',
                icon: FaGithub,
                label: 'GitHub',
                color: '#ffffff',
              },
              {
                href: 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7',
                icon: FaLinkedin,
                label: 'LinkedIn',
                color: '#0A66C2',
              },
              {
                href: 'https://x.com/hakimcolor',
                icon: FaXTwitter,
                label: 'X',
                color: '#ffffff',
              },
              {
                href: 'https://www.instagram.com/hakim.color/',
                icon: FaInstagram,
                label: 'Instagram',
                color: '#E4405F',
              },
              {
                href: 'https://www.facebook.com/hakimcolorofficial',
                icon: FaFacebook,
                label: 'Facebook',
                color: '#1877F2',
              },
              {
                href: 'https://wa.me/8801818777856',
                icon: FaWhatsapp,
                label: 'WhatsApp',
                color: '#25D366',
              },
              {
                href: 'mailto:hakimcolor777@gmail.com',
                icon: MdEmail,
                label: 'Email',
                color: '#EA4335',
              },
            ].map(({ href, icon: Icon, label, color }) => (
              <Link
                key={label}
                className="p-2.5 rounded-full transition-all active:scale-90 hover:scale-110"
                style={{ color, background: `${color}14`, border: `1px solid ${color}40` }}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-4 pt-4 border-t border-slate-800/50"
        >
          <p className="text-slate-500 text-xs leading-relaxed">
            Built with{' '}
            <span className="text-green-400 font-semibold">Next.js</span>
            {' & '}
            <span className="text-green-400 font-semibold">Tailwind CSS</span>
            {' · '}Designed &amp; developed by{' '}
            <span className="text-green-400 font-semibold">
              Muhamaad Azizul Hakim
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
