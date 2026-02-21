"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, Play, ShieldCheck } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="relative h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                {/* Ambient light pulse */}
                <motion.div
                    animate={{
                        opacity: [0.1, 0.3, 0.1],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/10 rounded-full blur-[120px]"
                />
            </div>

            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="text-center z-10"
            >
                <div className="flex justify-center mb-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
                        className="px-4 py-1 rounded-full glass border-accent-blue/20 text-[10px] uppercase tracking-widest text-accent-blue font-bold flex items-center gap-2"
                    >
                        <span className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-pulse" />
                        V2.0.0 Stable Release
                    </motion.div>
                </div>

                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-none">
                    ELEVATE YOUR <br />
                    <span className="text-gradient">GAMING REALM</span>
                </h1>

                <p className="max-w-xl mx-auto text-lg md:text-xl text-white/50 mb-10 font-medium">
                    The most advanced, secure, and performant launcher designed for the next generation of gamers. Fully customizable, Microsoft Integrated.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative px-8 py-4 bg-accent-blue rounded-2xl font-bold text-lg overflow-hidden transition-all duration-300 shadow-[0_0_40px_rgba(75,123,255,0.4)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <div className="flex items-center gap-2 relative z-10">
                            <Download className="w-5 h-5" />
                            Download Now
                        </div>
                    </motion.button>

                    <button className="px-8 py-4 glass rounded-2xl font-bold text-lg hover:border-white/20 transition-all duration-300 flex items-center gap-2">
                        <Play className="w-5 h-5 fill-white" />
                        Watch Trailer
                    </button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="w-5 h-5 text-white/30" />
                </motion.div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="hidden lg:flex absolute left-10 bottom-10 items-center gap-6"
            >
                <div className="flex items-center gap-2 text-white/30">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Verified Secure</span>
                </div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
