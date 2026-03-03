"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PressLogos from "@/components/PressLogos";
import Gallery from "@/components/Gallery";
import ProductList from "@/components/ProductList";
import InstagramReels from "@/components/InstagramReels";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <PressLogos />

      {/* Short Process Section with Premium Reveal */}
      <section className="relative bg-[#f5f5f4] py-32 overflow-hidden">
        {/* Background Decorative Text */}
        <div className="absolute left-[-5%] top-1/2 -translate-y-1/2 select-none opacity-[0.03] pointer-events-none">
          <span className="font-serif text-[20vw] font-bold leading-none tracking-tighter">PROCESS</span>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">How It Works</span>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Seamless Luxury</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
            {[
              { step: "01", title: "Select", desc: "Choose your piece from our curated high-jewelry collection." },
              { step: "02", title: "Rent", desc: "Book for your event with flexible rental periods and insurance." },
              { step: "03", title: "Return", desc: "Pre-paid shipping makes returns effortless after your occasion." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-primary/20 bg-white transition-all duration-500 group-hover:bg-primary group-hover:text-white">
                  <span className="font-serif text-4xl font-light text-primary group-hover:text-white">{item.step}</span>
                  <div className="absolute inset-0 rounded-full border border-primary/10 scale-110 transition-transform group-hover:scale-125" />
                </div>
                <h3 className="mb-4 text-xl font-bold uppercase tracking-widest">{item.title}</h3>
                <p className="max-w-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative">
        <Gallery />
        <ProductList
          featuredOnly={true}
          title="Featured Pieces"
          subtitle="A handpicked selection of our most coveted statement jewellery."
        />
        <InstagramReels />
      </div>

      <Footer />
    </main>
  );
}
