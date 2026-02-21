"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Terminal } from "lucide-react";

const DownloadCTA = () => {
    return (
        <section className="relative py-32 px-6 flex flex-col items-center justify-center overflow-hidden">
            {/* Background Pulse */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue rounded-full blur-[150px]"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 text-center glass p-12 md:p-24 rounded-[60px] border-white/5 max-w-4xl w-full"
            >
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
                    JOIN THE FUTURE <br />
                    OF <span className="text-gradient">GAMING</span>
                </h2>

                <p className="text-white/50 text-lg md:text-xl font-medium mb-12 max-w-xl mx-auto">
                    Download JugeLauncher today and redefine what's possible in your gaming experience. Fast, secure, and purely premium.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group px-10 py-5 bg-accent-blue rounded-[20px] font-black text-xl flex items-center gap-3 shadow-[0_0_50px_rgba(75,123,255,0.4)]"
                    >
                        <Download className="w-6 h-6" />
                        Download Stable 2.0
                    </motion.button>

                    <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">
                        <Terminal className="w-4 h-4" />
                        View Changelog
                    </button>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
                    <span>Windows 10/11</span>
                    <span>macOS Monterey+</span>
                    <span>Linux x64/ARM</span>
                </div>
            </motion.div>
        </section>
    );
};

export default DownloadCTA;
