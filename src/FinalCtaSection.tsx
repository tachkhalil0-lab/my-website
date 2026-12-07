import { ArrowUpRight } from 'lucide-react';
import { BITDEFENDER_AFFILIATE_URL } from '../constants/links';

export function FinalCtaSection() {
  return (
    <section className="bg-[#0A192F] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          Secure Your Business Today
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
          Protect your team, devices, and data with Bitdefender Business.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <a
            href={BITDEFENDER_AFFILIATE_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-8 py-4 text-base font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <span>Protect Your Business</span>
            <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>

          <p className="text-xs text-slate-400">
            You will be redirected to the official Bitdefender website.
          </p>
        </div>
      </div>
    </section>
  );
}
