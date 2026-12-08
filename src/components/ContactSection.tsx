import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_TRACKS, PERSONAL_INFO } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';
import {
  buildSafeMailtoUrl,
  sanitizePlainText,
  validateEmailAddress,
} from '../utils/security';

interface ContactSectionProps {
  activeMode: CareerMode;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ activeMode }: ContactSectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<string>(CONTACT_TRACKS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailtoUrl, setPreparedMailtoUrl] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizePlainText(name, 120);
    const cleanSubject = sanitizePlainText(subject, 200);
    const cleanMessage = sanitizePlainText(message, 2000);

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!validateEmailAddress(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (cleanSubject.length < 3) {
      nextErrors.subject = 'Please provide a brief subject line.';
    }
    if (cleanMessage.length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) {
      setPreparedMailtoUrl(null);
      return;
    }

    const composedSubject = `[${selectedTrack}] ${sanitizePlainText(subject, 160)}`;
    const composedBody = [
      `Name: ${sanitizePlainText(name, 120)}`,
      `Reply Email: ${email.trim()}`,
      `Opportunity / Topic: ${selectedTrack}`,
      '',
      sanitizePlainText(message, 1800),
    ].join('\n');

    const mailtoUrl = buildSafeMailtoUrl({
      recipient: PERSONAL_INFO.email,
      subject: composedSubject,
      body: composedBody,
    });

    setPreparedMailtoUrl(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${PERSONAL_INFO.email}`,
      `Subject: [${selectedTrack}] ${sanitizePlainText(subject, 160)}`,
      `From: ${sanitizePlainText(name, 120)} <${email.trim()}>`,
      '',
      sanitizePlainText(message, 1800),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details & Inquiry Tracks */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-slate-400">
              11. Contact &amp; Opportunities
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Let&apos;s Build Something Meaningful.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              I am interested in connecting with cybersecurity professionals, security
              researchers, SOC teams, developers, technology organizations, and people
              building innovative software systems.
            </p>

            {/* Futuristic Communication Routing Visual */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A101D] p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono">Direct Communication Channels</span>
                <span className="font-mono text-slate-500">Jhansi, IN</span>
              </div>
              <svg
                viewBox="0 0 360 76"
                className="mt-3 h-16 w-full"
                role="img"
                aria-label="Communication channel diagram connecting email, LinkedIn, and GitHub"
              >
                <line
                  x1="48"
                  y1="38"
                  x2="180"
                  y2="38"
                  stroke={activeMode.accentHex}
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                <line
                  x1="180"
                  y1="38"
                  x2="312"
                  y2="38"
                  stroke={activeMode.secondaryHex}
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {[
                  { x: 48, label: 'MAIL' },
                  { x: 180, label: 'MUKUL' },
                  { x: 312, label: 'PROFILES' },
                ].map((node, idx) => (
                  <g key={node.label}>
                    <rect
                      x={node.x - 36}
                      y="18"
                      width="72"
                      height="40"
                      rx="8"
                      fill="#060911"
                      stroke={idx === 1 ? activeMode.accentHex : 'rgba(148,163,184,0.3)'}
                      strokeWidth={idx === 1 ? '1.5' : '1'}
                    />
                    <text
                      x={node.x}
                      y="42"
                      textAnchor="middle"
                      fill={idx === 1 ? '#F8FAFC' : '#CBD5E1'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Direct Contact Card */}
            <div className="mt-5 space-y-4 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="truncate text-sm font-medium text-white hover:underline focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <a
                  href="tel:+916386597949"
                  className="font-mono hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-slate-800/80 pt-4">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form + Explicit Mailto Fallback */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-8"
            >
              <div>
                <label className="font-mono text-xs text-slate-400">
                  Select Conversation Focus
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CONTACT_TRACKS.map((track) => {
                    const isSelected = track === selectedTrack;
                    return (
                      <button
                        key={track}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTrack(track)}
                        className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                          isSelected
                            ? 'border-transparent text-slate-950 font-semibold'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                        style={
                          isSelected
                            ? { backgroundColor: activeMode.accentHex }
                            : undefined
                        }
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Alex Mercer"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@organization.com"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Security Engineering Internship / Collaboration"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share context about the opportunity, project, or research challenge..."
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#060911] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Backend Delivery Notice */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-xs leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  Static site notice: No server-side email delivery API is configured.
                  Submitting validates your message and opens a pre-filled{' '}
                  <code className="text-slate-200">mailto:</code> draft in your email
                  client.
                </span>
              </div>

              {preparedMailtoUrl && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-slate-700 bg-slate-900/90 p-4 text-xs text-slate-200"
                >
                  <p className="font-medium text-white">
                    Email draft prepared for your mail client (not sent via server).
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    <a
                      href={preparedMailtoUrl}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-semibold text-slate-950 hover:bg-white"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyDraft()}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 font-medium text-slate-200 hover:border-slate-500"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Draft Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-white"
                  style={{ backgroundColor: activeMode.accentHex }}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email Draft</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
