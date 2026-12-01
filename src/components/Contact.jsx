'use client';
import { useState } from 'react';
import { SECTION, SectionHeader, BTN_PRIMARY, LiveDot } from './ui';

const DETAILS = [
  ['Email', 'hakimcolor777@gmail.com', 'mailto:hakimcolor777@gmail.com'],
  ['WhatsApp', '+880 1818 777 856', 'https://wa.me/8801818777856'],
  ['Location', 'Dhaka, Bangladesh'],
];

const ELSEWHERE = [
  ['GitHub', 'https://github.com/hakimcolor1'],
  ['LinkedIn', 'https://www.linkedin.com/in/md-azizul-hakim-b646b22a7'],
  ['Facebook', 'https://www.facebook.com/hakimcolorofficial'],
];

const INPUT =
  'w-full rounded-lg border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none';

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
        intro="Have a project in mind? Send a message, or email me directly"
      />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <p className="mb-6 flex items-center gap-2 text-sm text-fg-2">
            <LiveDot />
            Open to freelance and full-time work
          </p>
          <dl className="divide-y divide-line border-y border-line">
            {DETAILS.map(([label, value, href]) => (
              <div key={label} className="flex justify-between gap-6 py-4 text-sm">
                <dt className="text-fg-3">{label}</dt>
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
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {ELSEWHERE.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 sm:p-6 md:p-8">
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
                  <input name="name" value={form.name} onChange={onChange} required className={INPUT} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-fg-2">Email</span>
                  <input type="email" name="email" value={form.email} onChange={onChange} required className={INPUT} autoComplete="email" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-2">Subject</span>
                <input name="subject" value={form.subject} onChange={onChange} required className={INPUT} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-fg-2">Message</span>
                <textarea name="message" value={form.message} onChange={onChange} required rows={6} className={`${INPUT} resize-none`} />
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" disabled={status === 'sending'} className={`${BTN_PRIMARY} disabled:opacity-60`}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                {status === 'error' && (
                  <p className="text-sm text-[#e5484d]">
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
