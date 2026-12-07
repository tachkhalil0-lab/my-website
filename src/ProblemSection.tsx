import { ResilientImage } from './ResilientImage';

const AUDIENCE_GROUPS = [
  'Small Business Owners',
  'Startups',
  'Agencies',
  'Freelancers',
  'IT Managers',
  'Remote Teams',
];

const EXPOSURE_AREAS = [
  {
    title: 'Ransomware & Operational Disruption',
    description:
      'Encrypted files and locked workstations can halt client deliveries, billing, and day-to-day operations.',
  },
  {
    title: 'Targeted Phishing Emails',
    description:
      'Fraudulent invoices and credential-harvesting links regularly bypass basic consumer email filters.',
  },
  {
    title: 'Distributed Remote Endpoints',
    description:
      'Home networks, shared workspaces, and travel laptops widen your attack surface without central oversight.',
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual */}
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-5">
            <ResilientImage
              src="/src/assets/images/startup_office_team_1796652619645.jpg"
              alt="Small business team collaborating on laptops in a modern office"
              fallbackTitle="Small Business & Startup Team Security"
              containerClassName="aspect-[4/3] w-full rounded-xl border border-slate-200 lg:h-full"
            />
          </div>

          {/* Right Narrative */}
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
            <p className="text-sm font-semibold text-[#1D4ED8]">Business Risk Reality</p>

            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Small Businesses Are Easy Targets
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Cyberattacks do not only target large companies. Small businesses, startups, and
              remote teams are often exposed to ransomware, phishing, and data breaches. Bitdefender
              Business helps protect your devices, data, and team.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-3">
              {EXPOSURE_AREAS.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-base font-semibold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-5 text-sm text-slate-600">
              <span className="font-semibold text-[#0A192F]">Built for: </span>
              {AUDIENCE_GROUPS.map((group, idx) => (
                <span key={group}>
                  {group}
                  {idx < AUDIENCE_GROUPS.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
