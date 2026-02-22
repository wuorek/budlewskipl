"use client";

import { Truck } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/5 bg-[#050505]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                            <Truck size={24} className="text-white" />
                        </div>
                        <div className="font-outfit">
                            <p className="text-xl font-black">BUDLEWSKI</p>
                            <p className="text-xs text-orange-500 uppercase tracking-widest">Taxi Bagażowe</p>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
                        <div className="text-gray-400">
                            <p className="text-sm uppercase tracking-widest mb-1">Kontakt</p>
                            <a href="tel:509034231" className="text-white hover:text-orange-500 transition-colors font-bold">509 034 231</a>
                        </div>
                        <div className="text-gray-400">
                            <p className="text-sm uppercase tracking-widest mb-1">Adres</p>
                            <p className="text-white">Zdrowa 22, Białystok</p>
                        </div>
                    </div>

                    <div className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Budlewski. Wszelkie prawa zastrzeżone.
                    </div>
                </div>
            </div>
        </footer>
    );
};
