"use client";

import React from "react";
import { motion } from "framer-motion";

const screenshots = [
    { title: "Standard Interface", desc: "Clean & Intuitive", color: "from-blue-500/20 to-purple-500/20" },
    { title: "Technical View", desc: "Engine Optimization", color: "from-emerald-500/20 to-blue-500/20" },
    { title: "Dynamic Themes", desc: "Full Customization", color: "from-pink-500/20 to-amber-500/20" },
    { title: "Core Settings", desc: "Hardware Acceleration", color: "from-cyan-500/20 to-purple-500/20" },
];

const GallerySection = () => {
    return (
        <section id="gallery" className="relative py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black tracking-tighter"
                >
                    VISUAL <span className="text-gradient">MASTERY</span>
                </motion.h2>
            </div>

            <div className="flex gap-8 overflow-x-auto pb-12 px-6 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
                {screenshots.map((screen, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex-shrink-0 w-[300px] md:w-[600px] h-[200px] md:h-[400px] glass rounded-[40px] border-white/5 relative overflow-hidden group snap-center"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${screen.color} group-hover:scale-110 transition-transform duration-700`} />

                        {/* Fake UI content */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <div className="glass p-6 rounded-3xl border-white/10 backdrop-blur-2xl">
                                <h4 className="text-xl font-bold mb-1">{screen.title}</h4>
                                <p className="text-white/40 text-sm font-medium">{screen.desc}</p>
                            </div>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-8 flex items-center justify-between text-white/20 font-bold uppercase tracking-widest text-[10px]">
                <span>Swipe to navigate</span>
                <div className="flex gap-2">
                    {[0, 1, 2, 3].map(n => <div key={n} className="w-8 h-1 bg-white/10 rounded-full" />)}
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
