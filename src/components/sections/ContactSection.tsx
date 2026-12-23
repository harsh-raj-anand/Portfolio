import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, Eye, Mail, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { fadeUpVariants, REVEAL_VIEWPORT } from '../../animations/variants';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { assetUrl } from '../../utils/assetUrl';
import { FloatingGeometry, type GeometrySlot } from '../common/FloatingGeometry';
import { SectionHeader } from '../common/SectionHeader';
import { SocialIcon } from '../common/SocialIcons';

const CONTACT_CUBE_SLOTS: GeometrySlot[] = [
  { top: '3rem', right: '2rem', scale: 0.92 },
  { top: '2.5rem', right: '22%', scale: 0.8 },
  { bottom: '2.5rem', right: '3rem', scale: 0.85 },
  { bottom: '3rem', left: '2rem', scale: 0.82 },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMessageText = () => {
    return [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      subject.trim() ? `Subject: ${subject.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const mailSubject = subject.trim() || `Portfolio inquiry from ${name.trim()}`;
    const mailBody = buildMessageText();
    const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
    setNotice(
      'Your email app is opening with your message pre-filled. Hit Send there to deliver it.',
    );
  };

  const handleCopyMessage = async () => {
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message before copying.');
      return;
    }
    setError('');
    try {
      await navigator.clipboard.writeText(buildMessageText());
      setCopiedMsg(true);
      setNotice('Message copied! You can paste it into any email app.');
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setError('Could not copy automatically. Please select and copy your message.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <FloatingGeometry
        variant="mini-cube"
        slots={CONTACT_CUBE_SLOTS}
        className="absolute z-0 opacity-50 sm:opacity-85"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Contact"
          title="Let&rsquo;s connect about internships &amp; collaborations"
          description="Open to AI/ML Engineer internships, project collaborations, and technical conversations. Reach out anytime by email, LinkedIn, or the message box below."
        />

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]"
        >
          {/* Direct Email & Resume card */}
          <div className="card-surface flex w-full min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-8">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {profileData.statusBadge}
              </span>

              <h3 className="mt-5 font-display text-xl font-bold leading-snug text-text-primary sm:text-[1.75rem]">
                Prefer direct email? Write to me anytime.
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-text-secondary">
                Feel free to reach out directly by email for internship roles, project
                discussions, or collaborations. You can also view or download my resume below.
              </p>

              <div className="mt-5 flex w-full min-w-0 flex-col gap-3 rounded-xl border border-line bg-bg-primary p-3.5 sm:flex-row sm:items-center sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[0.7rem] uppercase tracking-wider text-text-secondary">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="block truncate text-sm font-semibold text-text-primary hover:text-accent sm:text-base"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-line bg-bg-secondary px-3 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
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
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-5 sm:gap-3 sm:pt-6">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover sm:px-5"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={assetUrl(profileData.resume.filePath)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-bg-primary px-4 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>View Resume</span>
              </a>

              <a
                href={assetUrl(profileData.resume.filePath)}
                download={profileData.resume.downloadFilename}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-bg-primary px-4 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Profiles & Location card */}
          <div className="card-surface flex w-full min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-8">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-text-primary">
                Profiles &amp; Links
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                Where to find my code, projects, and updates.
              </p>

              <ul className="mt-5 space-y-3">
                {socialLinks.map((social) => (
                  <li key={social.id} className="min-w-0">
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-line bg-bg-primary p-3.5 transition-colors hover:border-accent sm:p-4"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-text-primary transition-colors group-hover:bg-accent-soft group-hover:text-accent">
                          <SocialIcon kind={social.icon} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-text-primary">
                            {social.label}
                          </p>
                          <p className="truncate font-mono text-xs text-text-secondary">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                <MapPin className="h-4 w-4 shrink-0 text-bronze-text" aria-hidden="true" />
                {profileData.location}
              </span>
              <span className="font-mono text-[0.72rem] text-text-secondary">
                {profileData.resume.updatedDate}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Contact Us message form */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="card-surface mt-5 w-full min-w-0 rounded-2xl p-5 sm:p-8"
        >
          <div className="mb-6 max-w-2xl">
            <h3 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Write your message below—submitting opens your email client pre-filled with your
              details, or you can copy the formatted text in one click.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-secondary"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-11 w-full rounded-xl border border-line bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-secondary"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-line bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-secondary"
              >
                Subject <span className="font-normal normal-case">(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity, collaboration, or question"
                className="h-11 w-full rounded-xl border border-line bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about the role, project, or question…"
                className="w-full rounded-xl border border-line bg-bg-primary px-3.5 py-3 text-sm leading-relaxed text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-bronze-text">
                {error}
              </p>
            )}

            {notice && (
              <p role="status" aria-live="polite" className="text-sm font-medium text-accent">
                {notice}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send via Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-bg-primary px-4 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
