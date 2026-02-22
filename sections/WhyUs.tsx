"use client";

import { ShieldCheck, Zap, DollarSign, Clock } from "lucide-react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { AnimatedContent } from "@/components/react-bits/AnimatedContent";

const features = [
    {
        icon: <Zap className="text-orange-500" size={32} />,
        title: "Szybkość działania",
        description: "Jesteśmy gotowi do działania niemal natychmiast. Ekspresowe podstawienie auta w Białymstoku."
    },
    {
        icon: <ShieldCheck className="text-orange-500" size={32} />,
        title: "Bezpieczeństwo",
        description: "Twoje rzeczy są u nas bezpieczne. Posiadamy odpowiednie zabezpieczenia (pasy, koce, folie)."
    },
    {
        icon: <DollarSign className="text-orange-500" size={32} />,
        title: "Tanie usługi",
        description: "Konkurencyjne ceny bez ukrytych kosztów. Uczciwe rozliczanie za transport lokalny i trasę."
    },
    {
        icon: <Clock className="text-orange-500" size={32} />,
        title: "Wieloletnie doświadczenie",
        description: "Od lat zajmujemy się transportem i przeprowadzkami. Znamy każdą ulicę w Białymstoku."
    }
];

export const WhyUs = () => {
    return (
        <section className="py-24 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <AnimatedContent direction="up" className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 font-outfit">Dlaczego My?</h2>
                    <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
                </AnimatedContent>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <AnimatedContent
                            key={index}
                            direction="up"
                            delay={index * 0.1}
                        >
                            <SpotlightCard className="h-full">
                                <div className="mb-6">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </SpotlightCard>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
};
