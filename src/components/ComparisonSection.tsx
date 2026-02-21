"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, X, Crown, ChevronDown } from "lucide-react";

const tiers = [
    {
        name: "Standard",
        price: "Free",
        description: "Perfect for casual players who want a solid, secure experience.",
        features: [
            { text: "Core Launcher Engine", status: true },
            { text: "Microsoft Integration", status: true },
            { text: "Standard Optimization", status: true },
            { text: "Basic Skin Support", status: true },
            { text: "Advanced Security", status: true },
            { text: "Priority Support", status: false },
            { text: "NitroBoost Acceleration", status: false },
            { text: "Custom UI Themes", status: false },
        ],
        buttonText: "Start Playing",
        highlight: false,
    },
    {
        name: "Pro",
        price: "$4.99",
        description: "The ultimate power-user experience with elite technical edge.",
        features: [
            { text: "Core Launcher Engine", status: true },
            { text: "Microsoft Integration", status: true },
            { text: "Standard Optimization", status: true },
            { text: "Basic Skin Support", status: true },
            { text: "Advanced Security", status: true },
            { text: "Priority Support", status: true },
            { text: "NitroBoost Acceleration", status: true },
            { text: "Custom UI Themes", status: true },
        ],
        buttonText: "Join Elite",
        period: "/mo",
        highlight: true,
    },
];

const ComparisonSection = () => {
    return (
        <section id="pricing" className="relative py-24 px-6 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

            <div className="max-w-7xl mx-auto text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black tracking-tighter mb-4"
                >
                    CHOOSE YOUR <span className="text-gradient">TIER</span>
                </motion.h2>
                <p className="text-white/40 font-medium text-lg max-w-xl mx-auto">
                    Whether you're a casual builder or a competitive pro, we have the right configuration for your journey.
                </p>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {tiers.map((tier, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                        className={`relative p-8 rounded-[40px] glass border border-white/5 flex flex-col ${tier.highlight ? "glow-blue border-accent-blue/20 ring-1 ring-accent-blue/30" : ""
                            }`}
                    >
                        {tier.highlight && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-blue rounded-full text-[10px] uppercase font-black tracking-[0.2em] flex items-center gap-2 shadow-lg">
                                <Crown size={12} />
                                Most Advanced
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-black tracking-tighter">{tier.price}</span>
                                {tier.period && <span className="text-white/30 font-bold uppercase tracking-widest text-xs">{tier.period}</span>}
                            </div>
                            <p className="mt-4 text-white/40 text-sm font-medium leading-relaxed">
                                {tier.description}
                            </p>
                        </div>

                        <div className="flex-1 space-y-4 mb-10">
                            {tier.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${feature.status ? "bg-accent-blue/20 text-accent-blue" : "bg-white/5 text-white/20"
                                        }`}>
                                        {feature.status ? <Check size={12} strokeWidth={4} /> : <X size={12} strokeWidth={4} />}
                                    </div>
                                    <span className={`text-sm font-medium ${feature.status ? "text-white/80" : "text-white/20"}`}>
                                        {feature.text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 ${tier.highlight
                                ? "bg-accent-blue hover:shadow-[0_0_30px_rgba(75,123,255,0.5)] scale-100 hover:scale-[1.02]"
                                : "glass hover:bg-white/10"
                            }`}>
                            {tier.buttonText}
                        </button>

                        {tier.highlight && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0.1, 0.3, 0.1] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute inset-0 pointer-events-none rounded-[40px] bg-gradient-to-br from-accent-blue/10 to-transparent"
                            />
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <button className="text-white/30 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2 mx-auto">
                    View full comparison matrix <ChevronDown size={14} />
                </button>
            </div>
        </section>
    );
};

export default ComparisonSection;
