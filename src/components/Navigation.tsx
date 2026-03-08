import React from 'react';
import { Cpu } from 'lucide-react';

export const Navigation: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
            <div className="w-full max-w-7xl liquid-glass rounded-full px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Cpu className="w-6 h-6" />
                    <span className="font-bold text-xl tracking-tight">TalentCurate</span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
                    <a href="#features" className="hover:text-black transition-colors">Features</a>
                    <a href="#how-it-works" className="hover:text-black transition-colors">How it Works</a>
                    <a href="https://talentcurate-docs.vercel.app" className="hover:text-black transition-colors">Docs</a>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-sm font-medium px-4 py-2 hover:text-black transition-colors">Log in</button>
                    <button className="btn-primary text-sm px-5 py-2">Get Started</button>
                </div>
            </div>
        </nav>
    );
};
