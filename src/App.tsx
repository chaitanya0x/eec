import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import CommunitySection from './components/CommunitySection';
import ContactSection from './components/ContactSection';
import EventsSection from './components/EventsSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InstagramSection from './components/InstagramSection';
import Navbar from './components/Navbar';
import ShareIdeaSection from './components/ShareIdeaSection';
import ThemeToggle from './components/ThemeToggle';
import WhatWeDoSection from './components/WhatWeDoSection';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B1120] dark:text-slate-100 flex flex-col transition-colors duration-200">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <HeroSection />
            <AboutSection />
            <WhatWeDoSection />
            <ShareIdeaSection />
            <CommunitySection />
            <EventsSection />
            <InstagramSection />
            <ContactSection />
          </main>

          <Footer />

          {/* Desktop quick theme toggle (omitted on mobile to respect 15% sticky viewport cap) */}
          <div className="hidden md:block fixed bottom-5 right-5 z-40">
            <ThemeToggle variant="compact" />
          </div>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
