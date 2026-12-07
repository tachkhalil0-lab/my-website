import { ArrowUpRight } from 'lucide-react';
import { BITDEFENDER_AFFILIATE_URL } from '../constants/links';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A192F] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(37,99,235,0.18),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium tracking-wide text-blue-300">
              Bitdefender Business · GravityZone Endpoint Security
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Your Business Data Is at Risk. Protect It With Bitdefender.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
              Enterprise-grade cybersecurity for small businesses, startups, and remote teams.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BITDEFENDER_AFFILIATE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-7 py-3.5 text-base font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>Protect Your Business</span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-base font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                See How It Works
              </a>
            </div>

            <p className="mt-6 text-sm font-medium text-slate-300">
              Ransomware protection <span aria-hidden="true" className="mx-2 text-blue-400">•</span>{' '}
              Phishing defense <span aria-hidden="true" className="mx-2 text-blue-400">•</span>{' '}
              Easy management
            </p>
          </div>

          {/* Right Product Showcase Column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0F2342]">
              <ResilientImage
                src="/src/assets/images/hero_security_console_1796652619410.jpg"
                alt="Laptop displaying the Bitdefender GravityZone business endpoint security management console"
                fallbackTitle="Bitdefender GravityZone Business Console"
                containerClassName="aspect-[4/3] w-full flex-1"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-slate-300">
                <span className="font-medium text-white">Bitdefender GravityZone Console</span>
                <span>Centralized protection for workstations, laptops, and servers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
