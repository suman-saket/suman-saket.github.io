import { useState } from 'react';
import {
  mutedText,
  pageContainer,
  sectionHeadingClass,
  subtleBorder,
} from '../utils/styles';

const email = 'sumansaket7@gmail.com';
const linkedinUrl = 'https://www.linkedin.com/in/saket-suman-2740801b1';

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M5.2 7.8H1.7V22h3.5V7.8ZM3.45 2A2.05 2.05 0 1 0 3.45 6.1 2.05 2.05 0 0 0 3.45 2ZM22.3 13.75c0-4.25-2.27-6.23-5.3-6.23-2.44 0-3.53 1.34-4.14 2.28V7.8H9.36V22h3.5v-7.03c0-1.85.35-3.65 2.65-3.65 2.27 0 2.29 2.12 2.29 3.77V22h3.5v-8.25Z" />
    </svg>
  );
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('idle');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <div className={`mt-8 pb-12 ${pageContainer.homeBoard}`}>
      <section className="mb-10">
        <h1 className={sectionHeadingClass}>Hiring? I'd love to hear about it.</h1>
        <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${mutedText}`}>
          Reach me for hiring opportunities.
        </p>
      </section>

      <section className="flex flex-col gap-4 sm:flex-row">
        <div className={`flex min-w-0 items-center gap-3 border px-4 py-3 ${subtleBorder}`}>
          <span className="shrink-0">
            <EmailIcon />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Email</span>
            <span className={`block truncate text-sm ${mutedText}`}>{email}</span>
            <span className="mt-2 flex flex-wrap gap-3 text-sm">
              <button
                type="button"
                onClick={copyEmail}
                className="font-semibold underline underline-offset-4"
                aria-label={`Copy email address ${email}`}
              >
                {copyStatus === 'copied'
                  ? 'Email copied'
                  : copyStatus === 'error'
                    ? 'Could not copy'
                    : 'Copy email'}
              </button>
              <a
                href={`mailto:${email}`}
                className="font-semibold underline underline-offset-4"
              >
                Email me
              </a>
            </span>
          </div>
        </div>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex min-w-0 items-center gap-3 border px-4 py-3 transition-colors hover:bg-ink/5 ${subtleBorder}`}
        >
          <span className="shrink-0">
            <LinkedInIcon />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">LinkedIn</span>
            <span className={`block text-sm ${mutedText}`}>Message on LinkedIn</span>
          </span>
        </a>
      </section>
    </div>
  );
}

export default Contact;
