import { BookOpen, Compass, GraduationCap, Lightbulb, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ACTIVITIES, type ActivityItem } from '../data/eecContent';

function ActivityIcon({ name }: { name: ActivityItem['iconName'] }) {
  const cls = 'w-5 h-5 text-blue-600 dark:text-blue-400';
  switch (name) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
  }
}

export default function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      className="relative py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0B1120] scroll-mt-16 transition-colors duration-200"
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
            What We Do
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">
            Where Ideas Meet Action.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Our gatherings create space for candid discussions, student founder connections, and
            collaborative thinking across Eluru.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVITIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-white dark:bg-[#131C31] p-7 hover:border-blue-400 dark:hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-1 shadow-sm shadow-slate-900/5 dark:shadow-lg dark:shadow-black/20"
            >
              <div className="w-11 h-11 rounded-xl border border-blue-200 dark:border-blue-500/25 bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mb-5 group-hover:border-blue-300 dark:group-hover:border-blue-400/40 group-hover:bg-blue-100/80 dark:group-hover:bg-blue-500/15 transition-colors">
                <ActivityIcon name={item.iconName} />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
