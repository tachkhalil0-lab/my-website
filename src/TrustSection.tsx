const TRUST_PILLARS = [
  {
    title: 'Global Security Research',
    description:
      'Backed by decades of threat intelligence focused on malware, ransomware, and phishing vectors affecting organizations worldwide.',
  },
  {
    title: 'Cross-Platform Coverage',
    description:
      'Consistent protection across Windows, macOS, and Linux laptops, desktops, and business servers from one cloud console.',
  },
  {
    title: 'Lightweight Performance',
    description:
      'Designed to run quietly in the background so your team can work without heavy system slowdowns or constant interruptions.',
  },
  {
    title: 'Flexible Team Scaling',
    description:
      'Start with a handful of seats and add devices cleanly as your agency, startup, or remote team expands.',
  },
];

export function TrustSection() {
  return (
    <section className="bg-[#0F172A] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-300">Established Expertise</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted Cybersecurity for Business
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-200">
              Bitdefender is a global cybersecurity company with experience protecting businesses
              from modern digital threats.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-6"
              >
                <h3 className="font-display text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
