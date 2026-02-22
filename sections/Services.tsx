"use client";

import { Box, Home, Package, Truck, Ruler } from "lucide-react";
import { AnimatedContent } from "@/components/react-bits/AnimatedContent";

const services = [
    {
        icon: <Box size={40} className="text-orange-500" />,
        title: "Bagażówka",
        description: "Idealna opcja na przewóz pojedynczych przedmiotów: mebli, AGD, RTV czy nowo zakupionych rzeczy ze sklepów (IKEA, Castorama, Leroy Merlin)."
    },
    {
        icon: <Home size={40} className="text-orange-500" />,
        title: "Przeprowadzki",
        description: "Kompleksowe przeprowadzki domów, mieszkań i biur. Pomagamy w zniesieniu i wniesieniu mienia. Białystok oraz trasy międzymiastowe."
    },
    {
        icon: <Truck size={40} className="text-orange-500" />,
        title: "Transport Towarowy",
        description: "Obsługa sklepów i hurtowni. Przewóz paletowy do 3 ton. Regularne zlecenia i jednorazowe transporty towarów na paletach."
    },
    {
        icon: <Ruler size={40} className="text-orange-500" />,
        title: "Dłużyca i Nietypowe",
        description: "Specjalizujemy się również w transporcie przedmiotów o nietypowych wymiarach, elementów konstrukcyjnych i dłużycy."
    }
];

export const Services = () => {
    return (
        <section id="services" className="py-24 bg-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <AnimatedContent direction="left" className="max-w-xl">
                        <p className="text-orange-500 font-bold uppercase tracking-widest mb-2">Nasza Oferta</p>
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit">Szeroki zakres usług transportowych</h2>
                    </AnimatedContent>
                    <AnimatedContent direction="right" className="text-gray-400 max-w-sm">
                        Dostosowujemy się do potrzeb klienta. Niezależnie czy to jedna szafa, czy całe mieszkanie – zadzwonimy, ustalimy, dowieziemy.
                    </AnimatedContent>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <AnimatedContent
                            key={index}
                            direction={index % 2 === 0 ? "left" : "right"}
                            delay={0.1}
                            className="group p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-orange-500/30 transition-all duration-500"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="shrink-0 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-orange-500/10 transition-colors">
                                    {service.icon}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
};
