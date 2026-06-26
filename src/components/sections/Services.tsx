// components/sections/Services.tsx

"use client";

import Container from "../ui/Container";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";

const services = [
    {
        title: "Excelencia en Rentabilidad",
        description:
            "Reingeniería integral orientada a maximizar la rentabilidad, optimizar costos y acelerar el crecimiento sostenible.",
        accent: "from-blue-500/20 to-cyan-500/20",
    },
    {
        title: "Agile Strategic Planning",
        description:
            "Planeamiento estratégico ejecutable que conecta visión, iniciativas y resultados mediante una metodología probada.",
        accent: "from-violet-500/20 to-blue-500/20",
    },
    {
        title: "General Manager Advisor",
        description:
            "Mentoría ejecutiva para líderes que buscan fortalecer su visión estratégica, liderazgo y capacidad de ejecución.",
        accent: "from-cyan-500/20 to-emerald-500/20",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-40 bg-[#0B1220]">
            <Container>
                <Reveal>
                    <div className="mb-20">
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Soluciones
                        </p>

                        <h2 className="text-6xl font-bold max-w-4xl">
                            Servicios diseñados para generar impacto real
                        </h2>
                    </div>

                    <div className="space-y-10">
                        {services.map((service) => (
                            <div
                                key={service.title}
                                className={`relative overflow-hidden rounded-[40px] border border-white/5 bg-gradient-to-br ${service.accent} p-12 md:p-16 transition-all duration-700 hover:scale-[1.02]`}
                            >
                                <div className="max-w-3xl">
                                    <h3 className="text-5xl font-bold mb-6">
                                        {service.title}
                                    </h3>

                                    <p className="text-xl text-slate-300 leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* <div className="mt-10 flex items-center gap-3 text-blue-400">
                                        <span>Conocer más</span>

                                        <ArrowRight size={20} />
                                    </div> */}
                                </div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}