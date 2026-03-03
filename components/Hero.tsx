"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative flex h-[100vh] mt-20 w-full items-center justify-center overflow-hidden bg-[#1c1917]">
            {/* Background Image with Parallax */}
            <motion.div
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop')`,
                    y: yBg,
                }}
                className="absolute inset-0 bg-cover bg-center brightness-[0.4]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1c1917]/20 to-[#1c1917]" />

            {/* Floating Decorative Elements */}
            <motion.div
                animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 right-1/4 h-64 w-64 rounded-full border border-primary/20 blur-3xl"
            />
            <motion.div
                animate={{ y: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full border border-primary/10 blur-3xl"
            />

            <div className="container relative z-10 px-4 sm:px-6 lg:px-8 text-center">
                <motion.div style={{ y: yText, opacity }}>
                    <div className="mx-auto max-w-4xl">
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "0.5em" }}
                            animate={{ opacity: 1, letterSpacing: "0.3em" }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="mb-6 block text-sm font-bold uppercase text-primary"
                        >
                            Exquisite Jewellery Rental
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="mb-8 font-serif text-6xl leading-[1.1] text-white md:text-8xl"
                        >
                            The Art of <br />
                            <span className="italic text-primary drop-shadow-[0_2px_10px_rgba(207,172,104,0.3)]">Adornment</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1.5, delay: 0.6 }}
                            className="mx-auto mb-12 max-w-lg text-xl font-light leading-relaxed text-white/60"
                        >
                            Step into a world of curated brilliance. Wear extraordinary
                            statement pieces for your most memorable moments.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                            className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0"
                        >
                            <button className="group relative flex items-center justify-center overflow-hidden rounded-full border border-primary bg-primary px-10 py-5 font-bold uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-primary">
                                <span className="relative z-10 flex items-center">
                                    Shop Now <ChevronRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                                </span>
                            </button>
                            <button className="group flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-10 py-5 font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/10">
                                The Gallery
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Progress Line */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute bottom-0 left-0 h-[1px] w-1/4 origin-left bg-primary"
            />

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
            >
                <div className="h-10 w-[1px] bg-gradient-to-b from-primary to-transparent" />
            </motion.div>
        </section>
    );
}
