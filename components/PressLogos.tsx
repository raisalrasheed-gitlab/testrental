"use client";

import { motion } from "framer-motion";

const brands = [
    "VOGUE",
    "Harper's BAZAAR",
    "ELLE",
    "Forbes",
    "The New York Times",
];

export default function PressLogos() {
    return (
        <section className="bg-background py-16 border-y border-border/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <p className="mb-10 text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground/60">
                    As Seen In
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-40 grayscale transition-all duration-500 hover:grayscale-0">
                    {brands.map((brand, idx) => (
                        <motion.span
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="font-serif text-lg font-bold tracking-tighter sm:text-2xl"
                        >
                            {brand}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
}
