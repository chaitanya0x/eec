import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/eecContent';
import EecClubLogo from './EecClubLogo';
import ThemeToggle from './ThemeToggle';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#what-we-do' },
  { label: 'Share Your Idea', href: '#share-idea' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-100 dark:bg-[#070B16] text-slate-600 dark:text-slate-400 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <EecClubLogo size="md" />
              <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white">
                ELURU ENTREPRENEUR CLUB
              </span>
            </div>
            <p className="font-display text-sm font-semibold tracking-wide text-blue-700 dark:text-blue-400">
              DREAM MEETS OPPORTUNITIES.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Inspiring Ideas. Building Businesses. Proudly Growing Eluru.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-300 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-slate-950 dark:hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-300 mb-4">
                Community
              </h3>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              </a>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-300 mb-2.5">
                Appearance
              </h3>
              <ThemeToggle variant="segmented" />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Eluru Entrepreneur Club. All Rights Reserved.</p>
          <p>Eluru, Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
