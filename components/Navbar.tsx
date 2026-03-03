"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 z-[100] w-full border-b border-primary/10 bg-background/80 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">

                    {/* Logo - Left Side */}
                    <div className="flex items-center">
                        <Link href="/" className="text-3xl font-serif font-bold tracking-tighter text-primary">
                            AURELIA
                        </Link>
                    </div>

                    {/* Actions - Right Side */}
                    <div className="flex items-center">
                        {/* Shopping Bag */}
                        <button className="relative p-2 text-foreground hover:text-primary transition-colors group">
                            <ShoppingBag size={22} className="group-hover:scale-110 transition-transform" />
                            <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-[0_0_10px_rgba(207,172,104,0.5)]">
                                0
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
