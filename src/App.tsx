import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { CTA } from './components/CTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <CTA />
      </main>

      <footer className="py-12 border-t border-black/5 text-center px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight">TalentCurate</span>
            <span className="text-text-muted text-sm ml-4">© {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center gap-8 text-sm font-medium text-text-muted">
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
