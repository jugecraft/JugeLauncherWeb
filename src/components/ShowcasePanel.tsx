"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Infinity as InfinityIcon, Zap } from "lucide-react";

const ShowcasePanel = () => {
    return (
        <section id="showcase" className="relative py-24 min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[100px] -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    <div className="absolute -inset-4 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative glass rounded-[40px] border-white/5 p-2 overflow-hidden aspect-video flex items-center justify-center">
                        {/* Simple representation of the launcher window */}
                        <div className="w-full h-full bg-[#15151A] rounded-[32px] border border-white/5 flex flex-col">
                            <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                                <div className="w-2 h-2 rounded-full bg-green-500/50" />
                                <div className="flex-1" />
                                <div className="w-20 h-2 bg-white/5 rounded-full" />
                            </div>
                            <div className="flex-1 flex p-4 gap-4">
                                <div className="w-1/4 h-full bg-white/5 rounded-2xl" />
                                <div className="flex-1 flex flex-col gap-4">
                                    <div className="h-1/3 bg-white/5 rounded-2xl relative overflow-hidden">
                                        <motion.div
                                            initial={{ x: "-100%" }}
                                            animate={{ x: "200%" }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent"
                                        />
                                    </div>
                                    <div className="flex-1 grid grid-cols-2 gap-4">
                                        <div className="bg-white/5 rounded-2xl" />
                                        <div className="bg-white/5 rounded-2xl" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating holographic elements */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute top-10 right-10 glass p-4 rounded-2xl border-accent-blue/20 flex flex-col gap-1 shadow-2xl"
                        >
                            <span className="text-[10px] font-bold text-accent-blue uppercase tracking-widest">Network Speed</span>
                            <span className="text-xl font-black italic">1.2 GB/S</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute bottom-10 left-10 glass p-4 rounded-2xl border-accent-purple/20 flex flex-col gap-1 shadow-2xl"
                        >
                            <span className="text-[10px] font-bold text-accent-purple uppercase tracking-widest">Latency</span>
                            <span className="text-xl font-black italic">2 MS</span>
                        </motion.div>
                    </div>
                </motion.div>

                <div className="flex flex-col gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
                            REDEFINING <span className="text-gradient">PERFORMANCE</span> STANDARDS
                        </h2>
                        <p className="text-lg text-white/50 font-medium mb-8">
                            JugeLauncher isn't just a gateway; it's an optimization layer that sits between your hardware and the game, ensuring every cycle is dedicated to your gameplay.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                            { icon: Cpu, label: "Core Engine", val: "Optimized V8" },
                            { icon: Zap, label: "Response", val: "0.01ms API" },
                            { icon: Globe, label: "CDN", val: "Global Edge" },
                            { icon: InfinityIcon, label: "Uptime", val: "99.99%" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-4 p-4 rounded-2xl glass border-white/5"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent-blue">
                                    <stat.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{stat.label}</div>
                                    <div className="text-lg font-bold">{stat.val}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="p-6 glass rounded-3xl border-accent-blue/10 relative overflow-hidden group hover:border-accent-blue/50 transition-colors"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Zap className="w-12 h-12 text-accent-blue" />
                        </div>
                        <h4 className="font-bold text-accent-blue mb-2 uppercase tracking-widest text-xs">Proprietary Tech</h4>
                        <p className="text-sm text-white/60 font-medium leading-relaxed">
                            Our "NitroBoost" technology pre-allocates JVM resources and optimizes memory garbage collection in real-time for Minecraft specifically.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ShowcasePanel;
