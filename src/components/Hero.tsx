import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 border border-black/5 mb-8"
                >
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold uppercase tracking-wider">AI-Powered Interviews</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-6xl md:text-8xl font-bold tracking-tight mb-8 text-balance"
                >
                    Curate the best talent with <br />
                    <span className="text-zinc-400">intelligent interviews</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xl text-text-muted max-w-2xl mx-auto mb-12 text-balance leading-relaxed"
                >
                    Real-time collaborative coding, live video, AI-powered analysis, and adaptive interview rooms — all self-hosted on your infrastructure.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button className="btn-primary flex items-center gap-2 group">
                        Start Free Trial
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="btn-secondary">
                        View Documentation
                    </button>
                </motion.div>
            </div>

            <div className="mt-20 max-w-6xl mx-auto relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-black/5 to-black/10 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative bg-white rounded-[2rem] border border-black/5 shadow-2xl overflow-hidden aspect-[16/9]"
                >
                    {/* Placeholder for dashboard image */}
                    <div className="absolute inset-0 bg-zinc-50 flex items-center justify-center">
                        <div className="text-zinc-300 text-lg font-medium flex flex-col items-center gap-4">
                            <div className="w-12 h-12 rounded-full border-2 border-dashed border-zinc-200" />
                            Interview Workspace Preview
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
