import {useState, type FormEvent} from 'react';
import {Check, Copy, Github, Linkedin, Mail, Send} from 'lucide-react';
import {profile} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${profile.social.email}\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setError('Please fill in your name, email address, subject, and message.');
      setPreparedMailto('');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setPreparedMailto('');
      return;
    }

    setError('');
    const body = `${trimmedMessage}\n\n—\n${trimmedName}\n${trimmedEmail}`;
    const href = `mailto:${profile.social.email}?subject=${encodeURIComponent(
      trimmedSubject,
    )}&body=${encodeURIComponent(body)}`;
    setPreparedMailto(href);
    window.location.href = href;
  };

  return (
    <section
      id="contact"
      className="bg-[#080D1A] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title="Let's connect and build something meaningful."
              description={profile.contactCta}
            />

            <div className="mt-9 space-y-4">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/90 bg-[#0C1322] p-4">
                <a
                  href={`mailto:${profile.social.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-cyan-300 shrink-0">
                    <Mail className="w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                      {profile.social.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700/80 hover:border-cyan-400/50 text-xs text-slate-300 hover:text-cyan-200 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cyan-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/40 p-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-cyan-300 shrink-0">
                  <Linkedin className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  <p className="text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                    Connect on LinkedIn
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/40 p-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-cyan-300 shrink-0">
                  <Github className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">GitHub</p>
                  <p className="text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                    Explore repositories on GitHub
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Right: Honest Mailto Contact Form */}
          <Reveal delay={90} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-[#0C1322] p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-slate-700/80 bg-[#080D1A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-slate-700/80 bg-[#080D1A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity / Project collaboration"
                  required
                  className="w-full rounded-lg border border-slate-700/80 bg-[#080D1A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about the role, project, or question..."
                  required
                  className="w-full rounded-lg border border-slate-700/80 bg-[#080D1A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none transition-colors resize-y"
                />
              </div>

              {error ? (
                <p role="alert" className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3.5 py-2.5">
                  {error}
                </p>
              ) : null}

              {preparedMailto ? (
                <div
                  role="status"
                  className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs text-slate-200 space-y-2"
                >
                  <p>
                    This portfolio has no backend mail server. Your default email app was requested to open with your message pre-filled for{' '}
                    <span className="font-medium text-cyan-300">{profile.social.email}</span>.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailto}
                      className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 font-medium"
                    >
                      Open email app again
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-200 cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-cyan-300" />
                          Draft copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy draft
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500">
                  Opens your email client with a pre-filled draft (no mock server submission).
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-[#060A13] font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
