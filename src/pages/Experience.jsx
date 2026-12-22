import {
  mutedText,
  pageContainer,
  sectionHeadingClass,
  subtleBorder,
} from '../utils/styles';

const experience = [
  {
    company: 'Bighaat',
    period: 'July 2022 - Current',
    roles: [
      {
        title: 'Software Engineer',
        //period: 'July 2022 - Current',
        details: [
          <>
            Enabled login and signup for internal web applications to prevent unauthorized access to tools used for real-user <strong>Crop Doctor</strong> answers and <strong>Kisan Vedika</strong> uploads.
          </>,
          <>
            Improved dashboard performance by adding <strong>pagination</strong> and other data-loading optimizations, reducing latency for the Agronomy team.
          </>,
          <>
            Added image and video handling features to improve efficiency and usability for the Agronomy team.
          </>,
          <>
            Developed internal web applications for both frontend and backend to manage content across the <strong>BigHaat</strong> website and app for the Marketing team.
          </>,
          <>
            Worked on a marketplace web application used by vendors to manage product catalogs, orders, and invoice support.
          </>,
          <>
            Worked on a <strong>UGC</strong> web application that allowed agricultural students to select and submit agricultural images and videos for better model-training results.
          </>,
          <>
            Architected and built a loyalty coins system with points lifecycle, expiry, reversals, and push notifications using <strong>AWS Lambda</strong> for scheduled and event-triggered jobs, increasing user retention by <strong>12%</strong> within three months of release.
          </>,
          <>
            Reduced developer friction by moving hardcoded constant values to <strong>blob storage</strong>, minimizing repeated releases and code merges across development, staging, and production environments.
          </>,
          <>
            Implemented sorting and filtering for <strong>BigHaat</strong> products and collections.
          </>,
          <>
            Worked on <strong>Call Me Back</strong> and <strong>Notify Me</strong> features that generated around <strong>400 requests per day</strong> related to order concerns and product stock availability.
          </>,
          <>
            Built an in-house CRM backend using <strong>NestJS</strong> to handle customer calls, messages, and tickets, removing the dependency on <strong>Zoho CRM</strong> and reducing financial expenses.
          </>,
          <>
            Integrated <strong>Snapmint</strong> EMI payments into the <strong>BigHaat</strong> portal, increasing average order value by <strong>20%</strong> compared with the previous value.
          </>,
          <>
            Integrated external order placement through the <strong>CSC</strong> portal, enabling third-party partners to transact directly on <strong>BigHaat</strong> and expanding B2B order channels with <strong>8-10 orders per day</strong>.
          </>,
          <>
            Worked with the <strong>Bihar Krishi</strong> team to provide <strong>Crop Doctor</strong> and product catalog APIs for their e-commerce store.
          </>,
          <>
            Built a <strong>VIP</strong> subscription and benefits system using <strong>NestJS</strong>, <strong>Node.js</strong>, <strong>TypeScript</strong>, and <strong>.NET</strong> microservices integrated through <strong>gRPC</strong>, allowing VIP users to receive free products and other benefits after a successful purchase.
          </>,
        ],
      },
    ],
  },
    {
    company: 'Lead Semantics',
    period: 'June 2022 - July 2022',
    roles: [
      {
        title: 'Full Stack Intern',
        //period: 'June 2022 - July 2022',
        details: [
        <>Used <strong> Node.Js and MySql</strong>  to Built dynamic Excel-to-database processing functionality, enabling users to upload spreadsheets and automatically convert them into structured database tables for further processing and visualization.</> ,
        <>Built the <strong>React </strong>  frontend with a clean architecture for modularity and maintainability</>
        ],
      },
    ],
  },
];

function Experience() {
  return (
    <div className={`mt-8 pb-12 ${pageContainer.homeBoard}`}>
      <section className="mb-10">
        <h1 className={sectionHeadingClass}>Professional experience</h1>
        <p className={`mt-3 max-w-3xl text-lg leading-relaxed ${mutedText}`}>
          Engineering Work Across E-Commerce Domain.
        </p>
      </section>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]">
        <div className="space-y-12">
          {experience.map(({ company, period, roles }) => (
            <article key={company}>
              <div className={`flex flex-wrap items-baseline justify-between gap-3 border-b pb-3 ${subtleBorder}`}>
                <h2 className="font-serif text-2xl font-normal">{company}</h2>
                <p className={`text-sm ${mutedText}`}>{period}</p>
              </div>

              <div className="mt-6 space-y-8">
                {roles.map(({ title, period: rolePeriod, details }) => (
                  <div key={title} className="relative pl-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 h-2 w-2 rounded-full bg-ink"
                    />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold">{title}</h3>
                      <p className={`text-sm ${mutedText}`}>{rolePeriod}</p>
                    </div>
                    <ul className="mt-3 space-y-2 text-base leading-relaxed">
                      {details.slice().reverse().map((detail, index) => (
                        <li key={index} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/60" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className={`lg:border-l lg:pl-8 ${subtleBorder}`}>
          <h2 className={sectionHeadingClass}>Companies</h2>
          <div className="mt-5 space-y-4">
            {experience.map(({ company, period, roles }) => (
              <div key={company} className={`border-b pb-4 ${subtleBorder}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold">{company}</h3>
                  <p className={`text-sm ${mutedText}`}>{period}</p>
                </div>
                <p className={`mt-1 text-sm ${mutedText}`}>
                  {roles.map(({ title }) => title).join(' -> ')}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
}

export default Experience;
