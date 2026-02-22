"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Truck } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background Effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.05),transparent_70%)]" />
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 mb-8"
                >
                    <Truck size={18} />
                    <span className="text-sm font-medium uppercase tracking-wider">Profesjonalny Transport Białystok</span>
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-outfit mb-6 tracking-tight leading-tight">
                    BUDLEWSKI <br />
                    <span className="text-orange-500">Taxi Bagażowe</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
                    Szybki, bezpieczny i tani transport Twoich towarów. Przeprowadzki, meble, palety do 3 ton w Białymstoku i całym kraju.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <motion.a
                        href="tel:509034231"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-xl transition-all orange-glow shadow-orange-500/20"
                    >
                        <Phone size={24} className="group-hover:animate-bounce" />
                        509 034 231
                    </motion.a>

                    <div className="flex flex-col items-start text-left sm:ml-4">
                        <div className="flex items-center gap-2 text-gray-300">
                            <MapPin size={18} className="text-orange-500" />
                            <span>Zdrowa 22, Białystok</span>
                        </div>
                        <a href="tel:857431811" className="text-gray-500 hover:text-white transition-colors">
                            Stacjonarny: 85 743 18 11
                        </a>
                    </div>
                </div>
            </div>

            {/* Decorative truck silhouette effect */}
            <motion.div
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 0.05, x: 100 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute bottom-10 -right-20 pointer-events-none hidden lg:block"
            >
                <Truck size={400} />
            </motion.div>
        </section>
    );
};
