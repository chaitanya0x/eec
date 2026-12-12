import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/eecContent';

export default function InstagramSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(INSTAGRAM_HANDLE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored when clipboard API is unavailable
    }
  };

  return (
    <section
      id="instagram"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0B1120] overflow-hidden scroll-mt-16 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[540px] h-[380px] rounded-full bg-fuchsia-500/8 dark:bg-fuchsia-600/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 bottom-0 w-[360px] h-[260px] rounded-full bg-blue-500/8 dark:bg-blue-600/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-gradient-to-br from-white via-slate-50 to-pink-50/40 dark:from-[#131C31] dark:via-[#11192D] dark:to-[#1C1430] p-8 sm:p-12 lg:p-16 shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-black/40"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-4">
              <span className="inline-flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
                <span>Instagram Community</span>
              </span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-white transition-colors"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-[-0.02em] leading-tight">
              Stay Connected. Be Part of the Journey.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Follow our journey, discover community activities, explore upcoming meetups and
              connect with fellow aspiring entrepreneurs on{' '}
              <span className="font-mono font-semibold text-slate-900 dark:text-white">{INSTAGRAM_HANDLE}</span>.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] hover:from-[#9345C7] hover:via-[#D13F92] hover:to-[#F03B78] shadow-[0_8px_28px_-6px_rgba(225,48,108,0.45)] hover:shadow-[0_12px_34px_-4px_rgba(225,48,108,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>VIEW INSTAGRAM PAGE</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center p-[1.5px] min-h-[48px] rounded-xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] shadow-[0_8px_26px_-8px_rgba(193,53,132,0.35)] hover:shadow-[0_12px_32px_-4px_rgba(247,119,55,0.45)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span className="w-full h-full inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-[10.5px] bg-white dark:bg-[#0F172A]/95 group-hover:bg-slate-50 dark:group-hover:bg-[#131C31] text-sm font-semibold tracking-wide text-slate-900 dark:text-white transition-colors duration-200">
                  <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0" aria-hidden="true" />
                  <span>CHAT WITH US ON INSTAGRAM</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span>
                Tap <strong className="text-slate-900 dark:text-slate-200 font-medium">Message</strong> on{' '}
                <span className="font-mono text-slate-900 dark:text-slate-200">{INSTAGRAM_HANDLE}</span> to start a conversation with our team.
              </span>
              <button
                type="button"
                onClick={handleCopyHandle}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-pink-700 dark:text-pink-300 hover:text-pink-900 dark:hover:text-white transition-colors py-1"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-700 dark:text-emerald-300">Username copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy username</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
