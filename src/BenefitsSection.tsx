import { ShieldCheck, LayoutDashboard, Building2 } from 'lucide-react';
import { BENEFITS, BenefitItem } from '../constants/links';

function renderBenefitIcon(iconName: BenefitItem['iconName']) {
  switch (iconName) {
    case 'shield':
      return <ShieldCheck className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />;
    case 'dashboard':
      return <LayoutDashboard className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />;
    case 'building':
      return <Building2 className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />;
  }
}

export function BenefitsSection() {
  return (
    <section id="benefits" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D4ED8]">Why Bitdefender Business</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
            Security Without Enterprise Complexity
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Practical endpoint protection engineered for organizations that need dependable defense
            without maintaining a full-time security operations center.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.number}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-blue-300"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                    {renderBenefitIcon(benefit.iconName)}
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-slate-400">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#0A192F]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-base font-medium leading-relaxed text-slate-800">
                  {benefit.description}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{benefit.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
