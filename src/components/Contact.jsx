'use client';
import { useState } from 'react';
import { FaWhatsapp, FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa6';
import { MdEmail, MdLocationOn } from 'react-icons/md';
import { SECTION, SectionHeader, BTN_PRIMARY, LiveDot } from './ui';

const DETAILS = [
  ['Email', 'hakimcolor777@gmail.com', 'mailto:hakimcolor777@gmail.com', MdEmail, '#EA4335'],
  ['WhatsApp', '+880 1818 777 856', 'https://wa.me/8801818777856', FaWhatsapp, '#25D366'],
  ['Location', 'Dhaka, Bangladesh', null, MdLocationOn, '#22C55E'],
];

const ELSEWHERE = [
  ['GitHub', 'https://github.com/hakimcolor1', FaGithub, '#FFFFFF'],
  ['LinkedIn', 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7', FaLinkedin, '#0A66C2'],
  ['Facebook', 'https://www.facebook.com/hakimcolorofficial', FaFacebook, '#1877F2'],
];

const INPUT =
  'w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-fg placeholder:text-fg-3 transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_4px_rgba(34,197,94,0.15)] focus:outline-none';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'b925b71a-80a1-4167-bc00-ea4132b8d735',
          ...form,
          from_name: 'Portfolio Contact Form',
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={SECTION}>
      <SectionHeader
        index="08"
        title="Contact"
        intro="Let's talk about your next project"
      />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <p className="mb-6 flex items-center gap-2 text-sm text-fg-2">
            <LiveDot />
            Open to freelance and full-time work
          </p>
          <dl className="space-y-3">
            {DETAILS.map(([label, value, href, Icon, color]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 rounded-xl border border-line bg-card p-3 pr-4 text-sm"
                style={{ backgroundImage: `linear-gradient(90deg, ${color}17, transparent 55%)` }}
              >
                <dt className="flex items-center gap-3 text-fg-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ color, backgroundColor: `${color}22` }}
                    aria-hidden
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  {label}
                </dt>
                <dd className="text-right text-fg">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="transition-colors hover:text-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mb-3 mt-10 text-sm text-fg-2">Elsewhere</h3>
          <ul className="flex flex-wrap gap-2 text-sm">
            {ELSEWHERE.map(([label, href, Icon, color]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-card px-3.5 text-fg-2 transition-colors hover:text-fg"
                >
                  <Icon className="h-4 w-4" style={{ color }} aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative overflow-hidden rounded-2xl border border-line bg-card p-5 sm:p-6 md:p-8"
          style={{ backgroundImage: 'linear-gradient(160deg, rgba(34,197,94,0.10), transparent 40%, rgba(34,197,94,0.08))' }}
        >
          <span
            className="absolute inset-x-0 top-0 h-0.5"
            style={{ background: 'linear-gradient(90deg, #22C55E, #22C55E)' }}
            aria-hidden
          />
          {status === 'sent' ? (
            <div className="flex min-h-[360px] flex-col justify-center">
              <p className="text-2xl font-medium text-fg">Message sent</p>
              <p className="mt-2 text-fg-2">Thanks for writing. I&apos;ll reply by email.</p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 self-start text-sm text-fg-2 underline decoration-line underline-offset-4 hover:text-fg"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-fg-2">Name</span>
                  <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required className={INPUT} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-fg-2">Email</span>
                  <input type="email" name="email" placeholder="Enter your email" value={form.email} onChange={onChange} required className={INPUT} autoComplete="email" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-2">Subject</span>
                <input name="subject" placeholder="What is it about?" value={form.subject} onChange={onChange} required className={INPUT} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-2">Message</span>
                <textarea name="message" placeholder="Tell me about your project, goals and timeline…" value={form.message} onChange={onChange} required rows={6} className={`${INPUT} resize-none`} />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" disabled={status === 'sending'} className={`${BTN_PRIMARY} disabled:opacity-60`}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                {status === 'error' && (
                  <p className="text-sm text-white">
                    That didn&apos;t go through. Try again, or email me directly
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
