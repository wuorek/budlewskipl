"use client";

import { Phone, MapPin, Mail, MessageSquare } from "lucide-react";
import { AnimatedContent } from "@/components/react-bits/AnimatedContent";
import { TextReveal } from "@/components/react-bits/TextReveal";

export const Contact = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background patterns */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <AnimatedContent direction="left">
                            <h2 className="text-4xl md:text-6xl font-black mb-8 font-outfit leading-tight">
                                Potrzebujesz <br />
                                <span className="text-orange-500">Transportu?</span>
                            </h2>
                            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-md">
                                Zadzwoń do nas już teraz, aby poznać wycenę Twojego zlecenia. Odpowiadamy błyskawicznie!
                            </p>
                        </AnimatedContent>

                        <div className="space-y-6">
                            <AnimatedContent direction="up" delay={0.1}>
                                <a
                                    href="tel:509034231"
                                    className="group flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/50 transition-all"
                                >
                                    <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                                        <Phone size={28} />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-400 font-medium uppercase tracking-wider block mb-1">Główny numer komórkowy</label>
                                        <span className="text-2xl md:text-3xl font-black">509 034 231</span>
                                    </div>
                                </a>
                            </AnimatedContent>

                            <AnimatedContent direction="up" delay={0.2}>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="flex-1 flex items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/5">
                                        <MapPin className="text-orange-500 shrink-0" />
                                        <span className="text-gray-300">ul. Zdrowa 22, 15-506 Białystok</span>
                                    </div>
                                    <div className="flex-1 flex items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/5">
                                        <Phone className="text-orange-500 shrink-0" size={18} />
                                        <span className="text-gray-300">85 743 18 11 (Stacjonarny)</span>
                                    </div>
                                </div>
                            </AnimatedContent>
                        </div>
                    </div>

                    <AnimatedContent direction="right" className="relative group">
                        <div className="aspect-square rounded-[40px] overflow-hidden bg-white/5 border border-white/10 relative">
                            {/* Fake Map Placeholder with design */}
                            <div className="absolute inset-0 bg-[#111] flex items-center justify-center flex-col text-center p-8">
                                <MapPin size={64} className="text-orange-500 mb-4 animate-bounce" />
                                <h3 className="text-2xl font-bold mb-2">Znajdziesz nas tutaj</h3>
                                <p className="text-gray-500 mb-6">Obsługujemy cały Białystok i woj. podlaskie</p>
                                <div className="bg-orange-500/10 border border-orange-500/20 px-6 py-3 rounded-xl text-orange-500 font-bold uppercase tracking-widest text-sm">
                                    Dojazd w 15-30 minut
                                </div>
                            </div>
                        </div>

                        {/* Float badge */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl shadow-orange-500/20 hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                                    <MessageSquare size={20} />
                                </div>
                                <div>
                                    <p className="text-black font-bold">Jesteśmy dostępni</p>
                                    <p className="text-gray-500 text-sm">Pn - Sb: 7:00 - 20:00</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};
