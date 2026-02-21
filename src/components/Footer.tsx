"use client";

import React from "react";
import { Github, Twitter, MessageSquare, Shield } from "lucide-react";

const Footer = () => {
    return (
        <footer className="relative py-12 border-t border-white/5 bg-black/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 mb-6 group cursor-pointer">
                        <div className="w-8 h-8 glass rounded-lg flex items-center justify-center group-hover:glow-blue transition-all duration-300">
                            <Shield className="w-5 h-5 text-accent-blue" />
                        </div>
                        <span className="font-bold text-lg tracking-tighter uppercase group-hover:text-accent-blue transition-colors duration-300">
                            JugeLauncher
                        </span>
                    </div>
                    <p className="text-white/30 text-sm font-medium leading-relaxed max-w-sm">
                        Empowering the next generation of gamers with software that prioritizes performance, security, and aesthetics above all else. Crafted for excellence.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold uppercase tracking-widest text-[10px] text-accent-blue mb-6">Product</h4>
                    <ul className="flex flex-col gap-4 text-sm font-medium text-white/40">
                        <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                        <li><a href="#showcase" className="hover:text-white transition-colors">Showcase</a></li>
                        <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                        <li><a href="#gallery" className="hover:text-white transition-colors">Visuals</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold uppercase tracking-widest text-[10px] text-accent-purple mb-6">Community</h4>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/60">
                            <Github size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/60">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/60">
                            <MessageSquare size={18} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
                <span>© 2026 Jugecraft. All Rights Reserved.</span>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
