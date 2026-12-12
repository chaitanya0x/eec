import { useState } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'motion/react';
import { COMMUNITY_GROUPS, type CommunityGroup } from '../data/eecContent';

function CommunityCard({ group, className, index }: { group: CommunityGroup; className: string; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-white dark:bg-[#131C31] hover:border-blue-400 dark:hover:border-slate-500/80 transition-colors duration-200 shadow-sm shadow-slate-900/5 dark:shadow-lg dark:shadow-black/20 ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        {!imgFailed ? (
          <img
            src={group.imageSrc}
            alt={group.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-[#0B142E] dark:via-[#0E1736] dark:to-[#1A1336] flex items-center justify-center">
            <Users className="w-10 h-10 text-blue-600/50 dark:text-blue-400/50" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent dark:from-[#131C31]/75 dark:via-transparent"
        />
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          {group.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {group.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function CommunitySection() {
  return (
    <section
      id="community"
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
            Our Community
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">
            Great Minds. Shared Ambitions. One Community.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            EEC brings together people who believe in innovation, entrepreneurship and creating
            opportunities.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {COMMUNITY_GROUPS.map((group, idx) => {
            const spanClass =
              idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';
            return (
              <CommunityCard
                key={group.id}
                group={group}
                index={idx}
                className={spanClass}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
