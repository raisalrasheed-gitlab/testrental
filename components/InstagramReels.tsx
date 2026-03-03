"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Play, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useState, useRef } from "react";

const reels = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
        video: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-woman-wearing-a-gold-necklace-41031-large.mp4",
        likes: "1.2k",
        comments: "45",
        link: "https://www.instagram.com/reels/C4V8kX_M4_J/",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
        video: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-woman-wearing-a-gold-necklace-41031-large.mp4",
        likes: "2.4k",
        comments: "128",
        link: "https://www.instagram.com/reels/C4V8kX_M4_J/",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
        video: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-woman-wearing-a-gold-necklace-41031-large.mp4",
        likes: "3.1k",
        comments: "92",
        link: "https://www.instagram.com/reels/C4V8kX_M4_J/",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
        video: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-woman-wearing-a-gold-necklace-41031-large.mp4",
        likes: "1.8k",
        comments: "56",
        link: "https://www.instagram.com/reels/C4V8kX_M4_J/",
    },
];

export default function InstagramReels() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [isMuted, setIsMuted] = useState(true);

    return (
        <section className="py-12 md:py-16 bg-white overflow-hidden">
            {/* SVG Gradient Definition */}
            <svg width="0" height="0" className="absolute">
                <defs>
                    <linearGradient id="instagram-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                        <stop stopColor="#f09433" offset="0%" />
                        <stop stopColor="#e6683c" offset="25%" />
                        <stop stopColor="#dc2743" offset="50%" />
                        <stop stopColor="#cc2366" offset="75%" />
                        <stop stopColor="#bc1888" offset="100%" />
                    </linearGradient>
                </defs>
            </svg>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-stone-50 rounded-lg">
                                <Instagram className="w-5 h-5" style={{ stroke: "url(#instagram-gradient)" }} />
                            </div>
                            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">As Seen On Instagram</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold">Follow Our Journey</h2>
                    </motion.div>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                        >
                            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            {isMuted ? "Unmute" : "Muted"}
                        </button>
                        <motion.a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-primary transition-colors duration-300 group"
                        >
                            @aurelia.jewelry
                            <Instagram className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ stroke: "url(#instagram-gradient)" }} />
                        </motion.a>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {reels.map((reel, idx) => (
                        <motion.div
                            key={reel.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            onMouseEnter={() => setHoveredId(reel.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => window.open(reel.link, "_blank")}
                            className="relative aspect-[9/16] group cursor-pointer overflow-hidden rounded-2xl bg-stone-100"
                        >
                            {/* Thumbnail */}
                            <Image
                                src={reel.image}
                                alt={`Instagram Reel ${reel.id}`}
                                fill
                                className={`object-cover transition-opacity duration-500 ${hoveredId === reel.id ? "opacity-0" : "opacity-100"}`}
                            />

                            {/* Video Player */}
                            <AnimatePresence>
                                {hoveredId === reel.id && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0"
                                    >
                                        <video
                                            src={reel.video}
                                            autoPlay
                                            loop
                                            muted={isMuted}
                                            playsInline
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <div className="flex gap-4 text-white font-bold text-sm mb-2">
                                    <span className="flex items-center gap-1.5">
                                        <span className="text-red-500">❤️</span>
                                        {reel.likes}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <span className="text-blue-400">💬</span>
                                        {reel.comments}
                                    </span>
                                </div>
                                <p className="text-white/80 text-xs font-medium line-clamp-2">
                                    Discover our timeless collection. #aurelia #jewelry #luxury
                                </p>
                            </div>

                            {/* Play Icon (Visible when not hovered) */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                                <div className="w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                    <Play className="w-5 h-5 text-white fill-current ml-1" />
                                </div>
                            </div>

                            {/* Instagram Icon Tag */}
                            <div className="absolute top-4 right-4 w-9 h-9 rounded-full  backdrop-blur-md flex items-center justify-center border border-white/10 group-hover:bg-white transition-colors">
                                <Instagram className="w-4 h-4" style={{ stroke: "url(#instagram-gradient)" }} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
