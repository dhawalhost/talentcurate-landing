import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Video, Fingerprint, BarChart3, Zap, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: <Code2 className="w-8 h-8" />,
        title: "Adaptive Coding",
        description: "High-performance Monaco editor with real-time CRDT sync and sandboxed execution."
    },
    {
        icon: <Video className="w-8 h-8" />,
        title: "Embedded Video",
        description: "Low-latency WebRTC meetings with automatic session recording and S3 storage."
    },
    {
        icon: <Fingerprint className="w-8 h-8" />,
        title: "Specialized Rooms",
        description: "UI that adapts to technical, behavioral, or system design interview formats."
    },
    {
        icon: <BarChart3 className="w-8 h-8" />,
        title: "AI Analysis",
        description: "Deep candidate performance insights powered by Google Gemini AI."
    },
    {
        icon: <Zap className="w-8 h-8" />,
        title: "Zero Cold Starts",
        description: "Pre-warmed Docker containers ensure code execution starts instantly."
    },
    {
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "Self-Hosted",
        description: "Full control over your data with easy Docker Compose deployment."
    }
];

export const Features: React.FC = () => {
    return (
        <section id="features" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 italic tracking-tight">Everything you need to hire <br /> the <span className="text-zinc-400">top 1%.</span></h2>
                    <p className="text-lg text-text-muted max-w-xl mx-auto">Designed by engineering leaders for modern hiring teams.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -8 }}
                            className="glass-card flex flex-col items-start text-left group"
                        >
                            <div className="mb-6 p-3 rounded-2xl bg-black/5 text-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-text-muted text-pretty leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
