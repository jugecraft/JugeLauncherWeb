"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Github, Shield } from "lucide-react";

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full z-[100] px-6 py-4 flex justify-between items-center"
        >
            <div className="flex items-center gap-2 group cursor-pointer">
                <div className="w-10 h-10 glass rounded-lg flex items-center justify-center group-hover:glow-blue transition-all duration-300">
                    <Shield className="w-6 h-6 text-accent-blue" />
                </div>
                <span className="font-bold text-xl tracking-tighter uppercase group-hover:text-accent-blue transition-colors duration-300">
                    JugeLauncher
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
                {["Features", "Showcase", "Pricing", "Gallery"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="hover:text-white transition-colors duration-300 relative group"
                    >
                        {item}
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-blue transition-all duration-300 group-hover:w-full" />
                    </a>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <a
                    href="https://github.com/jugecraft/JugeLauncher"
                    target="_blank"
                    className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                >
                    <Github className="w-5 h-5" />
                </a>
                <button className="px-6 py-2 glass rounded-full text-sm font-semibold flex items-center gap-2 hover:glow-blue hover:border-accent-blue transition-all duration-300">
                    <Download className="w-4 h-4" />
                    Download
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
