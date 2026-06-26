// components/sections/Methodology.tsx

"use client";

import Container from "../ui/Container";

const phases = [
    "Diagnóstico",
    "Identificación de oportunidades",
    "Implementación",
    "Dashboard Ejecutivo",
    "Resultados",
];

export default function Methodology() {
    return (
        <section id="methodology" className="py-40 bg-[#0B1220]">
            <Container>
                <h2 className="text-5xl font-bold mb-20">
                    Metodología
                </h2>

                <div className="grid md:grid-cols-5 gap-6">
                    {phases.map((phase, index) => (
                        <div
                            key={phase}
                            className="bg-[#111827] rounded-3xl p-8 text-center border border-white/5"
                        >
                            <div className="text-blue-400 text-5xl font-bold mb-6">
                                0{index + 1}
                            </div>

                            <div>{phase}</div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}