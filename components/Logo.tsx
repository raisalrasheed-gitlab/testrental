"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface LogoProps {
    className?: string;
    isDark?: boolean;
}

export default function Logo({ className = "", isDark = false }: LogoProps) {
    return (
        <Link href="/" className={`flex items-center gap-4 group ${className}`}>
            {/* Emblem SVG Recreation */}
            <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                    {/* Sun/Floral Rays */}
                    {[...Array(16)].map((_, i) => (
                        <motion.path
                            key={i}
                            d="M50 50L50 10"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="text-primary"
                            initial={{ rotate: i * 22.5 }}
                            animate={{ rotate: [i * 22.5, i * 22.5 + 5, i * 22.5] }}
                            transition={{ duration: 4, repeat: Infinity, delay: i * 0.1 }}
                        />
                    ))}

                    {/* Floral Decorative Leaves */}
                    <path d="M50 85C40 85 30 75 30 65C30 55 40 45 50 45" stroke="currentColor" strokeWidth="2" className="text-primary" />
                    <path d="M50 85C60 85 70 75 70 65C70 55 60 45 50 45" stroke="currentColor" strokeWidth="2" className="text-primary" />

                    {/* The "A" Emblem */}
                    <text
                        x="50"
                        y="68"
                        textAnchor="middle"
                        className="font-serif text-[32px] font-bold fill-primary"
                        style={{ fontFamily: 'var(--font-serif)' }}
                    >
                        A
                    </text>

                    {/* Outer Ring */}
                    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" className="text-primary opacity-30" />
                </svg>
            </div>

            {/* Brand Text */}
            <div className="flex flex-col items-start leading-[1.1]">
                <span className={`font-serif text-3xl md:text-4xl font-bold tracking-[0.05em] ${isDark ? "text-white" : "text-[#3a3a3a]"}`}>
                    AURELIA
                </span>
                <span className={`text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase ${isDark ? "text-primary/90" : "text-primary/70"}`}>
                    Exclusive Jewellery Rental
                </span>
                <span className={`text-[7px] md:text-[8px] font-medium tracking-[0.4em] uppercase ${isDark ? "text-white/40" : "text-black/30"}`}>
                    Curated for your occasions
                </span>
            </div>
        </Link>
    );
}
