import React, { useState } from 'react';
import { PERSONAL_INFO, SITE_CONFIG } from '../data/portfolioData';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'prepared' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const buildInquiryText = () =>
    `From: ${formData.name} (${formData.email})\nSubject: ${
      formData.subject || 'Portfolio Inquiry'
    }\n\n${formData.message}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleCopyInquiry = () => {
    navigator.clipboard?.writeText(buildInquiryText()).catch(() => {});
    setCopiedInquiry(true);
    setTimeout(() => setCopiedInquiry(false), 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Real form endpoint if configured in SITE_CONFIG.contactFormEndpoint
    if (SITE_CONFIG.contactFormEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
      } catch {
        setStatus('error');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Graceful fallback: open email client AND provide copyable formatted text
    const mailtoSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus('prepared');
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
                Inquiries &amp; Collaboration
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {PERSONAL_INFO.availability}. Available for remote and hybrid engagements across data analysis, agricultural economics research, and AI data operations.
              </p>
            </div>

            <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    Direct Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)] break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-ink)] shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                      <span className="text-[var(--accent-ink)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    LinkedIn
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)] inline-flex items-center gap-1"
                    >
                      <span>linkedin.com/in/{PERSONAL_INFO.linkedinUsername}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    GitHub
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)] inline-flex items-center gap-1"
                    >
                      <span>github.com/{PERSONAL_INFO.githubUsername}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4">
                <dt className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Base Location
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                  {PERSONAL_INFO.location}
                </dd>
              </div>
            </dl>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--surface-elevated)] rounded-md p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] mb-1">
              Send a message
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-6">
              {SITE_CONFIG.contactFormEndpoint
                ? 'Messages are sent directly to Habeeb Amoo.'
                : 'Prepares an email draft in your mail app, with a one-click copy fallback for webmail users.'}
            </p>

            {status === 'sent' ? (
              <div className="p-6 rounded-sm bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 space-y-3">
                <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Message received
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Thank you for reaching out. Your inquiry has been delivered successfully.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="text-xs font-medium text-[var(--accent-ink)] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : status === 'prepared' ? (
              <div className="p-6 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-4">
                <div className="space-y-1">
                  <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    Draft prepared
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    If your default mail client did not open automatically, copy the formatted message below and send it directly to{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-medium text-[var(--accent-ink)] hover:underline"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-[var(--accent-primary)] text-[var(--surface-canvas)] dark:text-[#121210] text-xs font-medium cursor-pointer"
                  >
                    {copiedInquiry ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedInquiry ? 'Copied message' : 'Copy formatted message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="h-9 px-4 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                  >
                    Edit message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === 'error' && (
                  <p className="p-3 rounded-sm bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300">
                    Could not send automatically. Please copy your message or email {PERSONAL_INFO.email} directly.
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-primary)]">
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Dr. A. Balogun"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-primary)]">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@organization.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--text-primary)]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Data Analyst Role / Research Brief Request"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-primary)]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Share details regarding the role, project, or research document requested..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-[var(--accent-primary)] resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--surface-canvas)] dark:text-[#121210] text-xs font-medium transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {SITE_CONFIG.contactFormEndpoint ? (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      </>
                    ) : (
                      <>
                        <Mail className="h-3.5 w-3.5" />
                        <span>Prepare Email Draft</span>
                      </>
                    )}
                  </button>

                  {formData.message.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {copiedInquiry ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedInquiry ? 'Copied' : 'Copy text'}</span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
