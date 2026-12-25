'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Mail, MapPin, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageShell } from './ui';

const Field: React.FC<{
  label: string;
  index: string;
  children: React.ReactNode;
}> = ({ label, index, children }) => (
  <label className="group block">
    <span className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle transition-colors group-focus-within:text-accent">
      <span>{index}</span>
      {label}
    </span>
    {children}
  </label>
);

const inputClass =
  'w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-[17px] text-fg placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none focus:ring-0 disabled:opacity-50';

export const ContactPage: React.FC = () => {
  const { submitContact, portfolio } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      const result = await submitContact(name, email, message);
      if (result) {
        setSuccess(true);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell className="flex min-h-full max-w-6xl items-center">
      <div
        className="animate-rise grid w-full grid-cols-1 overflow-hidden rounded-[32px] border border-line bg-surface/70 md:grid-cols-[1.05fr_1fr]"
      >
        {/* Left column: always-dark statement panel */}
        <div className="relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#0b0a09] p-8 text-[#efe9de] sm:p-10">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#ff5a2b] opacity-50 blur-[90px] animate-aurora-a" />
            <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#8b73ff] opacity-40 blur-[90px] animate-aurora-b" />
            <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
          </div>

          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a2b]" />
              Get In Touch
            </span>
            <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl">
              Let's build<br />something <em className="bg-gradient-to-r from-[#ff5a2b] to-[#ffb43a] bg-clip-text pr-2 text-transparent">great.</em>
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed text-white/65">
              Have a role, a project in mind, or just want to say hello? Leave a message here and Vinay will reach back as soon as possible.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            <a
              href={`mailto:${portfolio.profile?.email ?? ''}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-white/25"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff5a2b] text-white">
                <Mail className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Email Me</span>
                <span className="block truncate text-sm font-medium">{portfolio.profile?.email}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <MapPin className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Based In</span>
                <span className="block text-sm font-medium">{portfolio.profile?.location}</span>
              </span>
            </div>
            <p className="pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              ● Typically responds in under 24 hours.
            </p>
          </div>
        </div>

        {/* Right column: Form */}
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 py-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-[0_20px_50px_-15px_var(--accent)]"
                >
                  <Check className="h-9 w-9" strokeWidth={2.5} />
                </motion.div>
                <div className="space-y-2">
                  <h3 className="font-display text-4xl text-fg">Message sent.</h3>
                  <p className="mx-auto max-w-sm text-[14px] leading-relaxed text-muted">
                    Thank you for reaching out. I've received your message and will get back to you soon.
                  </p>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg cursor-pointer"
                >
                  <span>Send Another Message</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-7"
              >
                <Field label="Your Name" index="01">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </Field>

                <Field label="Email Address" index="02">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane.doe@example.com"
                    disabled={isSubmitting}
                    className={inputClass}
                  />
                </Field>

                <Field label="Your Message" index="03">
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    disabled={isSubmitting}
                    className={`${inputClass} resize-none`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting || !name.trim() || !email.trim() || !message.trim()}
                  className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-fg py-2 pl-6 pr-2 text-[15px] font-medium text-bg transition-all duration-300 hover:shadow-[0_15px_40px_-15px_var(--accent)] disabled:opacity-40 disabled:hover:shadow-none cursor-pointer"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-disabled:scale-x-0" />
                  <span className="relative transition-colors group-hover:text-white group-disabled:text-bg">
                    {isSubmitting ? 'Sending…' : 'Submit Message'}
                  </span>
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-bg text-fg">
                    {isSubmitting ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-fg border-t-transparent" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
                    )}
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  );
};
