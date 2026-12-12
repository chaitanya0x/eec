import { ArrowRight, ChevronDown, Instagram, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, LOCATION_TEXT } from '../data/eecContent';
import EecClubLogo from './EecClubLogo';
import HeroCanvas from './HeroCanvas';
import ThemeToggle from './ThemeToggle';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-slate-50 dark:bg-[#0B1120] bg-eec-grid scroll-mt-16 transition-colors duration-200"
    >
      {/* Atmospheric executive cobalt & indigo glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/3 -translate-x-1/2 w-[780px] h-[440px] rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[540px] h-[380px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/14 blur-[140px]"
      />

      {/* Subtle architectural geometric accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hidden md:block absolute top-20 right-[8%] w-72 h-72 rounded-3xl border border-slate-300/60 dark:border-blue-500/15 rotate-12" />
        <div className="hidden md:block absolute bottom-20 left-[6%] w-44 h-44 rounded-full border border-slate-300/50 dark:border-indigo-500/15" />
      </div>

      <HeroCanvas />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Primary Value Proposition */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-blue-700 dark:text-blue-400 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>Eluru Entrepreneur Club</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
              <span className="text-slate-600 dark:text-slate-400">{LOCATION_TEXT}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white leading-[1.06] text-[clamp(2.35rem,4.7vw,4.25rem)]"
            >
              DREAM MEETS{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 dark:from-blue-400 dark:via-indigo-400 dark:to-sky-400 bg-clip-text text-transparent">
                OPPORTUNITIES.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium leading-relaxed max-w-2xl"
            >
              Nurturing entrepreneurs and aspiring student founders. Inspiring ideas, building
              businesses, proudly growing Eluru.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
            >
              Have an idea that could become something bigger? Meet like-minded thinkers, explore
              opportunities, share your vision and take your first step towards entrepreneurship
              with EEC.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href="#share-idea"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-500 dark:hover:to-indigo-500 shadow-lg shadow-blue-900/20 dark:shadow-blue-950/50 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>SHARE YOUR IDEA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#instagram"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold tracking-wide text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/65 hover:bg-white dark:hover:bg-slate-800/80 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm dark:shadow-none transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>CONNECT WITH EEC</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 pt-7 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
            >
              <p>
                An open, growing community for aspiring founders and student innovators in Eluru.
              </p>
              <div className="flex items-center gap-4">
                <ThemeToggle variant="segmented" />
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors shrink-0"
                >
                  <span>Explore EEC</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Official EEC Club Emblem Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-slate-200/90 dark:border-slate-700/70 bg-white/90 dark:bg-gradient-to-b dark:from-[#131C31]/95 dark:to-[#0E1629]/95 p-7 sm:p-9 shadow-xl shadow-slate-900/10 dark:shadow-2xl dark:shadow-black/50 backdrop-blur-xl">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-sky-500/15 dark:from-blue-500/20 dark:via-indigo-500/15 dark:to-sky-500/20 blur-xl"
                  />
                  <EecClubLogo
                    size="xl"
                    className="relative ring-2 ring-slate-200 dark:ring-slate-600/50 shadow-xl"
                  />
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  ELURU ENTREPRENEUR CLUB
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Inspire · Connect · Build
                </p>

                <div className="w-full h-px bg-slate-200 dark:bg-slate-700/70 my-6" />

                <div className="w-full grid grid-cols-1 gap-3 text-left">
                  <a
                    href="#share-idea"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/75 hover:border-blue-400 dark:hover:border-blue-500/50 px-4 py-3 transition-all duration-150"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">Pitch Your Concept</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Submit privately to our team</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/75 hover:border-pink-400 dark:hover:border-pink-500/50 px-4 py-3 transition-all duration-150"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Instagram className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">Official Instagram</p>
                        <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">{INSTAGRAM_HANDLE}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
