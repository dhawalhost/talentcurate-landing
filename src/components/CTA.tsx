import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export const CTA: React.FC = () => {
    return (
        <section className="py-32 px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl mx-auto rounded-[3rem] bg-black text-white p-12 md:p-20 text-center relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-800 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2 group-hover:opacity-40 transition-opacity duration-1000"></div>

                <div className="relative z-10">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 italic tracking-tight">Ready to transform your <br /> hiring process?</h2>
                    <p className="text-xl text-zinc-400 max-w-xl mx-auto mb-12">Join forward-thinking companies already using TalentCurate to build better teams.</p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all">
                            Book a Demo
                        </button>
                        <div className="flex items-center gap-3 text-zinc-500 font-medium">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            99.9% Platform Uptime
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
