import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BITDEFENDER_AFFILIATE_URL,
  HOW_IT_WORKS_STEPS,
  TEAM_PROFILES,
} from '../constants/links';
import { ResilientImage } from './ResilientImage';

export function HowItWorksSection() {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(TEAM_PROFILES[0].id);
  const activeProfile =
    TEAM_PROFILES.find((profile) => profile.id === selectedProfileId) ?? TEAM_PROFILES[0];

  return (
    <section id="how-it-works" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Steps Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#1D4ED8]">Simple Onboarding</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Protect Your Business in 3 Steps
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
              Move from exposed endpoints to centralized visibility without hardware appliances or
              lengthy IT rollouts.
            </p>

            <ol className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-5 py-6">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A192F] font-mono text-sm font-medium tabular-nums text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0A192F]">{item.title}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Interactive Team Size Fit Selector */}
            <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-base font-bold text-[#0A192F]">
                  Select your team size to preview deployment fit
                </h3>

                <div
                  role="tablist"
                  aria-label="Business device count"
                  className="inline-flex rounded-lg border border-slate-200 bg-white p-1"
                >
                  {TEAM_PROFILES.map((profile) => {
                    const isActive = profile.id === activeProfile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedProfileId(profile.id)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          isActive
                            ? 'bg-[#0A192F] text-white'
                            : 'text-slate-600 hover:text-[#0A192F]'
                        }`}
                      >
                        {profile.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-[#1D4ED8]">
                  {activeProfile.recommendedFocus}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">{activeProfile.audience}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeProfile.deploymentNote}
                </p>
                <a
                  href={BITDEFENDER_AFFILIATE_URL}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] underline-offset-4 hover:underline"
                >
                  <span>Compare Bitdefender Business plans</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <ResilientImage
                src="/src/assets/images/remote_it_manager_1796652619302.jpg"
                alt="IT manager configuring endpoint protection policies on a laptop"
                fallbackTitle="Centralized Endpoint Management"
                containerClassName="aspect-[4/3] w-full flex-1"
              />
              <div className="border-t border-slate-200 bg-white p-6">
                <p className="font-display text-base font-bold text-[#0A192F]">
                  Built for lean IT &amp; busy founders
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Assign policies once and apply them across Windows, macOS, and Linux devices
                  whether employees work in the office or remotely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
