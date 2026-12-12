import { motion } from 'motion/react';
import { ABOUT_PILLARS } from '../data/eecContent';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0F172A] scroll-mt-16 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400 uppercase mb-3">
              About Us
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em] leading-tight">
              More Than a Club. A Community of Dreamers.
            </h2>
            <p className="mt-6 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#131C31] rounded-xl p-5">
              Eluru Entrepreneur Club is an open, growing grassroots community — not a registered
              company, investment organization, or formal startup incubator. Our focus is simple:
              bringing driven people together to share ideas and encourage one another.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            <p>
              Eluru Entrepreneur Club is a growing community that brings together aspiring
              entrepreneurs, student founders and innovative thinkers under one platform.
            </p>
            <p>
              We believe great ideas deserve encouragement, the right conversations and
              opportunities to grow.
            </p>
            <p>
              Through meetups, discussions, networking and collaborative activities, we aim to
              inspire people to turn their entrepreneurial dreams into meaningful action.
            </p>
            <p className="text-slate-900 dark:text-white font-semibold pt-1">
              Together, we are building an entrepreneurial culture in Eluru.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/70 dark:bg-[#131C31] p-7 hover:border-blue-400 dark:hover:border-blue-500/50 transition-all duration-200 hover:-translate-y-1 shadow-sm dark:shadow-none"
            >
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <span className="font-mono tabular-nums text-sm font-semibold text-blue-700 dark:text-blue-400">
                  {pillar.index}
                </span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700/80 group-hover:bg-blue-400/60 dark:group-hover:bg-blue-500/40 transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                {pillar.index} – {pillar.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
