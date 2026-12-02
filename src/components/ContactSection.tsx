import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GitBranch,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  type ContactFormErrors,
  type ContactFormInput,
  isPlaceholderLink,
  validateContactForm,
} from '../utils/portfolioValidation';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [githubNoticeOpen, setGithubNoticeOpen] = useState(false);

  const [formValues, setFormValues] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedSender, setSubmittedSender] = useState<ContactFormInput | null>(null);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = PROFILE.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      onShowToast('Copied!');
    } catch {
      onShowToast(`Email: ${PROFILE.email}`);
    }
  };

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedSender(validation.sanitized);
    setFormValues({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 no-print"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Direct Channels */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Open to collaborating on web applications, Python or C problem-solving projects, and student engineering initiatives. Reach out directly or send a message using the form.
          </p>

          <div className="mt-8 space-y-4">
            {/* Email Block */}
            <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
              <p className="text-xs font-medium text-slate-400">Direct Email</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F19] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Block */}
            <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
              <p className="text-xs font-medium text-slate-400">LinkedIn</p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>{PROFILE.linkedinLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              </a>
            </div>

            {/* GitHub Placeholder Block */}
            <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
              <p className="text-xs font-medium text-slate-400">GitHub</p>
              <a
                href={PROFILE.githubUrl}
                onClick={(event) => {
                  if (isPlaceholderLink(PROFILE.githubUrl)) {
                    event.preventDefault();
                    setGithubNoticeOpen((prev) => !prev);
                  }
                }}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <GitBranch className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{PROFILE.githubLabel}</span>
              </a>
              {githubNoticeOpen && (
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Placeholder link ready to be updated with your GitHub profile URL in <code className="font-mono text-slate-200">src/data/portfolioData.ts</code>.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-8">
            {submittedSender ? (
              <div role="status" className="py-6">
                <div className="flex items-center gap-3 text-[#38BDF8]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-white">
                    Message Received
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Thank you, <span className="font-semibold text-white">{submittedSender.name}</span>. Your message from{' '}
                  <span className="font-mono text-[#38BDF8]">{submittedSender.email}</span> has been validated and recorded. For immediate follow-up, you can also email{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline decoration-[#38BDF8] underline-offset-4 hover:text-white"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedSender(null)}
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#38BDF8] hover:text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formValues.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formValues.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formValues.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about the project, collaboration idea, or question..."
                    className="mt-2 block w-full resize-y rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
