import { meta, skillGroups } from '../data/home';
import {
  homeLeadClass,
  mutedText,
  pageContainer,
  sectionHeadingClass,
  subtleBorder,
  underlineLinkClass,
} from '../utils/styles';

const socials = [
  { href: 'https://x.com/Saa_Suuu', label: 'Twitter', icon: 'twitter' },
  { href: 'https://github.com/suman-saket', label: 'GitHub', icon: 'github' },
  { href: 'https://www.linkedin.com/in/saket-suman-2740801b1', label: 'LinkedIn', icon: 'linkedin' },
];

function SocialIcon({ name }) {
  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.2c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.57-.29-5.27-1.29-5.27-5.69 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.18A10.96 10.96 0 0 1 12 6.08c.98 0 1.96.13 2.88.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.11 3.06.75.81 1.2 1.84 1.2 3.1 0 4.41-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
      </svg>
    );
  }

  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M5.2 7.8H1.7V22h3.5V7.8ZM3.45 2A2.05 2.05 0 1 0 3.45 6.1 2.05 2.05 0 0 0 3.45 2ZM22.3 13.75c0-4.25-2.27-6.23-5.3-6.23-2.44 0-3.53 1.34-4.14 2.28V7.8H9.36V22h3.5v-7.03c0-1.85.35-3.65 2.65-3.65 2.27 0 2.29 2.12 2.29 3.77V22h3.5v-8.25Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L3 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.45 4.05H6.61l11.19 15.79Z" />
    </svg>
  );
}

function Home() {
  return (
    <div className={`mt-8 pb-12 ${pageContainer.homeBoard}`}>
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,.65fr)] lg:gap-16 lg:items-start">
        <div>
          <h1 className="font-serif text-4xl font-normal tracking-tight">Saket Suman</h1>
          <p className={`mt-3 ${homeLeadClass}`}>
            A Software Engineer working across backend, frontend, infrastructure and AI.
          </p>

          <div className="mt-8 flex flex-wrap gap-5">
            {socials.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`${underlineLinkClass} inline-flex h-8 w-8 items-center justify-center`}
              >
                <SocialIcon name={icon} />
              </a>
            ))}
          </div>
        </div>

        <aside className={`lg:border-l lg:pl-12 ${subtleBorder}`}>
          <h2 className={sectionHeadingClass}>At a glance</h2>
          <dl className="mt-5 space-y-5">
            {meta.map(({ label, value }) => (
              <div key={label}>
                <dt className={mutedText}>{label}</dt>
                <dd className="mt-1 text-base leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className={`mt-12 border-t pt-8 ${subtleBorder}`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className={sectionHeadingClass}>What I work on</h2>
          <p className={`text-sm ${mutedText}`}>Not Tied to single Stack</p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ category, skills }) => (
            <article
              key={category}
              className={`min-h-52 border p-5 ${subtleBorder}`}
            >
              <h3 className="font-serif text-xl font-normal">{category}</h3>
              <ul className={`mt-3 space-y-1 text-sm ${mutedText}`}>
                {skills.map((skill) => (
                  <li key={skill}>- {skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
