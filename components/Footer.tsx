import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1c1917] py-20 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    <div className="md:col-span-1">
                        <Link href="/" className="font-serif text-3xl font-bold tracking-tighter text-primary">
                            AURELIA
                        </Link>
                        <p className="mt-6 text-sm leading-relaxed text-white/60">
                            Redefining luxury through accessibility. Wear the world's most
                            coveted jewellery for your special moments.
                        </p>
                    </div>

                    <div>
                        <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">
                            Shopping
                        </h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li><Link href="/" className="hover:text-primary transition-colors">All Collection</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">Most Popular</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">Gift Cards</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">
                            Information
                        </h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li><Link href="/" className="hover:text-primary transition-colors">How It Works</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="/" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">
                            Contact Us
                        </h4>
                        <div className="mb-6 flex space-x-4">
                            <a href="#" className="rounded-full bg-white/5 p-3 text-white transition-all hover:bg-primary hover:text-white">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="rounded-full bg-white/5 p-3 text-white transition-all hover:bg-primary hover:text-white">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="rounded-full bg-white/5 p-3 text-white transition-all hover:bg-primary hover:text-white">
                                <Twitter size={20} />
                            </a>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-white/70">
                            <Mail size={16} />
                            <span>concierge@aurelia.com</span>
                        </div>
                    </div>
                </div>

                <div className="mt-20 border-t border-white/10 pt-8 text-center text-xs text-white/40">
                    <p>© {new Date().getFullYear()} Aurelia Premium Jewellery Rental. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
