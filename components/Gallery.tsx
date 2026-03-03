"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";

export default function Gallery() {
    // Use all products for the gallery to "show all images"
    const galleryItems = products.slice(0, 20); // Showing a full cinematic grid of 20 pieces

    return (
        <section className="py-12 md:py-16 bg-[#fafaf9]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 md:mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px]">The Vault View</span>
                        <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Glimpse the Extraordinary</h2>
                        <div className="mx-auto mt-6 h-[1px] w-20 bg-primary/30" />
                    </motion.div>
                </div>

                <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
                    {galleryItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="relative mb-6 break-inside-avoid overflow-hidden rounded-lg group"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />

                            {/* Premium Hover Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex flex-col items-center justify-center p-6 text-center">
                                <span className="text-primary font-bold uppercase tracking-widest text-[10px] mb-2 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                                    {item.category}
                                </span>
                                <h3 className="text-white font-serif text-lg font-medium translate-y-4 transition-transform duration-500 group-hover:translate-y-0 delay-75">
                                    {item.name}
                                </h3>
                            </div>

                            {/* Glassmorphic Badge */}
                            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-[10px] text-white/80 font-bold uppercase tracking-widest opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                Aurelia Vault
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-muted-foreground text-sm italic font-serif"
                    >
                        Each piece is a testament to timeless elegance and artisanal craftsmanship.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
