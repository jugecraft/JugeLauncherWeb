"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Cpu, Palette, Layout, Lock } from "lucide-react";

const features = [
    {
        title: "Military-Grade Security",
        description: "Multi-layered protection system ensuring your account and data remain untouchable.",
        icon: Shield,
        color: "text-blue-400",
        glow: "bg-blue-500/10",
    },
    {
        title: "Microsoft Managed",
        description: "Seamless and secure authentication directly through official Microsoft services.",
        icon: Lock,
        color: "text-purple-400",
        glow: "bg-purple-500/10",
    },
    {
        title: "Extreme Optimization",
        description: "Resource-efficient engine designed for maximum FPS and zero latency.",
        icon: Zap,
        color: "text-cyan-400",
        glow: "bg-cyan-500/10",
    },
    {
        title: "Deep Personalization",
        description: "Tailor every aspect of your experience with modular themes and advanced settings.",
        icon: Palette,
        color: "text-pink-400",
        glow: "bg-pink-500/10",
    },
    {
        title: "Client-Side Intelligence",
        description: "Smart management that adapts to your hardware for the best possible configuration.",
        icon: Cpu,
        color: "text-emerald-400",
        glow: "bg-emerald-500/10",
    },
    {
        title: "Premium AAA Interface",
        description: "Liquid-smooth transitions and a futuristic UI that feels like a cinematic masterpiece.",
        icon: Layout,
        color: "text-amber-400",
        glow: "bg-amber-500/10",
    },
];

const FeaturesSection = () => {
    return (
        <section id="features" className="relative py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black tracking-tighter mb-4"
                >
                    ENGINEERED FOR <span className="text-gradient">PERFECTION</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-white/40 font-medium text-lg max-w-2xl mx-auto"
                >
                    Every module is crafted with precision to deliver an unparalleled gaming ecosystem. High-performance, secure, and infinitely customizable.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="group relative p-8 glass rounded-3xl overflow-hidden transition-all duration-300 hover:border-accent-blue/40"
                    >
                        <div className={`absolute top-0 right-0 w-32 h-32 ${feature.glow} blur-[60px] translate-x-10 -translate-y-10 rounded-full group-hover:opacity-100 opacity-0 transition-opacity duration-500`} />

                        <div className={`mb-6 w-12 h-12 flex items-center justify-center rounded-2xl glass ${feature.color} group-hover:glow-blue transition-all duration-300`}>
                            <feature.icon className="w-6 h-6" />
                        </div>

                        <h3 className="text-xl font-bold mb-3 group-hover:text-accent-blue transition-colors duration-300">
                            {feature.title}
                        </h3>

                        <p className="text-white/40 leading-relaxed font-medium group-hover:text-white/60 transition-colors duration-300">
                            {feature.description}
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-blue opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                            Learn Technical Details
                            <span className="text-lg">→</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
