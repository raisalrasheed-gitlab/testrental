"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

interface ProductListProps {
    featuredOnly?: boolean;
    title?: string;
    subtitle?: string;
    variant?: "light" | "dark";
}

const categories = ["All", "Necklaces", "Earrings", "Rings", "Bracelets"];

export default function ProductList({
    featuredOnly = false,
    title = "Our Collection",
    subtitle = "Select by category to find your perfect match",
    variant = "light"
}: ProductListProps) {
    const [activeCategory, setActiveCategory] = useState("All");

    const displayProducts = featuredOnly
        ? products.filter(p => p.featured)
        : activeCategory === "All"
            ? products
            : products.filter(p => p.category === activeCategory);

    const isDark = variant === "dark";

    return (
        <section className={`py-12 md:py-16 transition-colors duration-500 ${isDark ? "bg-[#0a0a0a] text-white" : "bg-background text-foreground"}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 md:mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">{title}</h2>
                        <p className={`${isDark ? "text-white/60" : "text-muted-foreground"}`}>{subtitle}</p>
                    </motion.div>
                </div>

                {/* Category Filter */}
                {!featuredOnly && (
                    <div className="mb-16 flex flex-wrap justify-center gap-4">
                        {categories.map((cat, idx) => (
                            <motion.button
                                key={cat}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                onClick={() => setActiveCategory(cat)}
                                className={`rounded-full px-8 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300
                  ${activeCategory === cat
                                        ? "bg-primary text-white shadow-[0_0_20px_rgba(207,172,104,0.4)]"
                                        : isDark
                                            ? "border border-white/10 bg-white/5 text-white/70 hover:border-primary hover:text-primary"
                                            : "border border-border bg-white text-foreground hover:border-primary hover:text-primary"
                                    }`}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>
                )}

                {/* Product Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3"
                >
                    <AnimatePresence mode="popLayout">
                        {displayProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5 }}
                                className={`group relative flex flex-col overflow-hidden transition-all duration-500
                  ${isDark ? "bg-[#141414] border border-white/5" : "bg-white border border-transparent shadow-sm"}
                  hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-2`}
                            >
                                {/* Image Container */}
                                <div className="relative aspect-[4/5] w-full overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-110"
                                    />

                                    {/* Premium Overlays */}
                                    <div className={`absolute inset-0 transition-opacity duration-500 bg-gradient-to-t 
                    ${isDark ? "from-[#0a0a0a] via-transparent" : "from-black/40 via-transparent"} 
                    opacity-0 group-hover:opacity-100`}
                                    />

                                    {/* Floating Badge */}
                                    {product.featured && (
                                        <div className="absolute top-4 right-4 flex items-center space-x-1 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                                            <Star size={10} fill="currentColor" />
                                            <span>Elite</span>
                                        </div>
                                    )}

                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                                        <button className="transform translate-y-4 rounded-full bg-primary px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:scale-105 hover:bg-primary/90 group-hover:translate-y-0 shadow-[0_10px_20px_rgba(207,172,104,0.3)]">
                                            Reserve Now
                                        </button>
                                    </div>
                                </div>

                                {/* Info Container */}
                                <div className="flex flex-1 flex-col p-8 text-center">
                                    <span className="mb-2 text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                                        {product.category}
                                    </span>
                                    <h3 className={`mb-4 font-serif text-2xl font-medium tracking-tight transition-colors duration-300 ${isDark ? "text-white group-hover:text-primary" : "text-foreground group-hover:text-primary"}`}>
                                        {product.name}
                                    </h3>

                                    <div className="mt-auto pt-6 border-t border-primary/10">
                                        <div className="flex items-center justify-center space-x-3">
                                            <span className={`text-2xl font-serif italic ${isDark ? "text-primary" : "text-primary"}`}>
                                                ${product.price}
                                            </span>
                                            <span className={`text-[10px] uppercase tracking-widest ${isDark ? "text-white/40" : "text-muted-foreground"}`}>
                                                Per Event
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Accent Line */}
                                <div className="h-[2px] w-0 bg-primary transition-all duration-700 group-hover:w-full" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {displayProducts.length === 0 && (
                        <div className="col-span-full py-32 text-center">
                            <p className={`text-lg font-light ${isDark ? "text-white/40" : "text-muted-foreground"}`}>
                                The vault is currently closed for this category.
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* View All Button */}
                {featuredOnly && (
                    <div className="mt-20 text-center">
                        <Link
                            href="/products"
                            className="group relative inline-flex items-center space-x-3 overflow-hidden rounded-full border border-primary/30 px-10 py-4 transition-all hover:border-primary"
                        >
                            <span className={`text-xs font-bold uppercase tracking-[0.3em] ${isDark ? "text-white" : "text-foreground"}`}>
                                Explore Complete Vault
                            </span>
                            <ArrowRight size={16} className={`transition-transform duration-300 group-hover:translate-x-1 ${isDark ? "text-white" : "text-primary"}`} />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
