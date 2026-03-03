"use client";

import Navbar from "@/components/Navbar";
import ProductList from "@/components/ProductList";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-[#0a0a0a] pt-20">
            <Navbar />

            {/* Page Header (Premium Black Variant) */}
            <section className="relative overflow-hidden bg-[#141414] py-32 text-white border-b border-primary/10">
                {/* Background Decorative Rings */}
                <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 select-none opacity-[0.05] pointer-events-none">
                    <span className="font-serif text-[30vw] font-bold leading-none tracking-tighter text-primary">AURELIA</span>
                </div>

                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="text-primary font-bold uppercase tracking-[0.5em] text-xs">Exclusively Curated</span>
                        <h1 className="mt-6 font-serif text-6xl font-bold md:text-8xl tracking-tight">The Collection</h1>
                        <p className="mx-auto mt-8 max-w-2xl text-xl font-light text-white/50 leading-relaxed">
                            Explore 22 masterfully crafted pieces. From royal galas to private views,
                            wear the extraordinary with our signature rental collection.
                        </p>
                    </motion.div>
                </div>

                {/* Animated Accent Line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-gradient-to-r from-[#141414] via-primary to-[#141414]"
                />
            </section>

            <ProductList
                variant="dark"
                title="Full Vault"
                subtitle="Sort through our elite categories of necklaces, earrings, rings, and bracelets."
            />

            <Footer />
        </main>
    );
}
