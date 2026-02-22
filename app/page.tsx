"use client";

import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { WhyUs } from "@/sections/WhyUs";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { motion, useScroll, useSpring } from "framer-motion";
import { Truck, Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <main className="relative">
            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-orange-500 origin-left z-[100]"
                style={{ scaleX }}
            />

            {/* Floating Header */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0a]/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-8"}`}>
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <Truck size={18} className="text-white" />
                        </div>
                        <div className="font-outfit hidden sm:block">
                            <span className="font-bold text-lg tracking-tighter">BUDLEWSKI</span>
                            <span className="text-orange-500 text-[10px] block leading-none font-bold">TAXI BAGAŻOWE</span>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#services" className="text-sm font-medium hover:text-orange-500 transition-colors uppercase tracking-widest">Usługi</a>
                        <a href="#contact" className="text-sm font-medium hover:text-orange-500 transition-colors uppercase tracking-widest">Kontakt</a>
                        <a
                            href="tel:509034231"
                            className="px-5 py-2.5 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-all flex items-center gap-2"
                        >
                            <Phone size={14} />
                            Zadzwoń
                        </a>
                    </nav>

                    <a href="tel:509034231" className="md:hidden w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white">
                        <Phone size={18} />
                    </a>
                </div>
            </header>

            <Hero />
            <WhyUs />
            <Services />
            <Contact />
            <Footer />
        </main>
    );
}
