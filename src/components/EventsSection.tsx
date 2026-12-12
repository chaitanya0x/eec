import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { INSTAGRAM_URL, UPCOMING_EVENTS } from '../data/eecContent';

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0F172A] scroll-mt-16 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400 uppercase mb-3">
            Events &amp; Meetups
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">
            Meet. Connect. Grow.
          </h2>
        </motion.div>

        {UPCOMING_EVENTS.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#131C31] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-sm dark:shadow-none"
          >
            <div className="max-w-2xl space-y-3">
              <div className="w-11 h-11 rounded-xl border border-blue-200 dark:border-blue-500/25 bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </div>
              <p className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-snug">
                Something exciting is on the way. Stay connected with EEC for upcoming meetups and
                entrepreneurial gatherings.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Announcements for upcoming sessions and gatherings in Eluru are shared directly on
                our Instagram page.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-500 dark:hover:to-indigo-500 transition-all duration-150 whitespace-nowrap shrink-0 shadow-md shadow-blue-900/15 dark:shadow-none"
            >
              <span>Follow Meetup Updates</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UPCOMING_EVENTS.map((event) => (
              <article
                key={event.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#131C31] p-7 flex flex-col justify-between gap-6 shadow-sm dark:shadow-none"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-medium">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {event.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {event.location}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{event.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-500 dark:hover:to-indigo-500 transition-colors whitespace-nowrap"
                >
                  <span>Register Now</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
