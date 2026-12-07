import { BITDEFENDER_AFFILIATE_URL } from '../constants/links';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#071120] py-10 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold text-white">
              Bitdefender Business Guide
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Independent resource featuring Bitdefender Business offers.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#problem" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#benefits" className="transition-colors hover:text-white">
              Benefits
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
            <a
              href={BITDEFENDER_AFFILIATE_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              Bitdefender Business Plans
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p className="font-medium text-slate-300">
            This page may contain affiliate links. I may earn a commission at no extra cost to you.
          </p>
          <p className="shrink-0 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Bitdefender Business Guide
          </p>
        </div>
      </div>
    </footer>
  );
}
