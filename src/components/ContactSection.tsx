import { ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_TEXT,
} from '../data/eecContent';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0F172A] scroll-mt-16 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400 uppercase mb-3">
              Contact
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">
              Your Entrepreneurial Journey Starts Here.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Have questions, collaboration opportunities or an idea you&apos;d like to discuss?
              Connect with Eluru Entrepreneur Club.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] hover:from-[#9345C7] hover:via-[#D13F92] hover:to-[#F03B78] shadow-[0_8px_26px_-6px_rgba(225,48,108,0.4)] hover:shadow-[0_12px_32px_-4px_rgba(225,48,108,0.6)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>VIEW INSTAGRAM PAGE</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center p-[1.5px] min-h-[48px] rounded-xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] shadow-[0_8px_24px_-8px_rgba(193,53,132,0.3)] hover:shadow-[0_12px_30px_-4px_rgba(247,119,55,0.4)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span className="w-full h-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-[10.5px] bg-white dark:bg-[#0F172A]/95 group-hover:bg-slate-50 dark:group-hover:bg-[#131C31] text-sm font-semibold tracking-wide text-slate-900 dark:text-white transition-colors duration-200">
                  <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0" aria-hidden="true" />
                  <span>CHAT WITH US ON INSTAGRAM</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 gap-4"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/70 dark:bg-[#131C31] p-6 flex items-start justify-between gap-4 hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors shadow-sm dark:shadow-none"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl border border-blue-200 dark:border-blue-500/25 bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Instagram</p>
                  <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {INSTAGRAM_HANDLE}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Direct messages &amp; community updates
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors shrink-0" aria-hidden="true" />
            </a>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/70 dark:bg-[#131C31] p-6 flex items-start gap-4 shadow-sm dark:shadow-none">
              <div className="w-11 h-11 rounded-xl border border-indigo-200 dark:border-indigo-500/25 bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white break-all">
                  {CONTACT_EMAIL}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Community email placeholder (configurable for your custom domain)
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/70 dark:bg-[#131C31] p-6 flex items-start gap-4 shadow-sm dark:shadow-none">
              <div className="w-11 h-11 rounded-xl border border-sky-200 dark:border-sky-500/25 bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {LOCATION_TEXT}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Growing local startup &amp; student founder community
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
