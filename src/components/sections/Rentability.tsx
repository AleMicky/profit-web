// components/sections/Rentability.tsx

"use client";

import Container from "../ui/Container";

const benefits = [
    "Mejora sustancial en la rentabilidad",
    "Incremento del Market Share",
    "Mayor eficiencia operativa",
    "Optimización de costos",
    "Mayor disponibilidad de caja",
    "Capital de trabajo más eficiente",
];

export default function Rentability() {
    return (
        <section id="rentability" className="py-40">
            <Container>
                <div className="grid lg:grid-cols-2 gap-20">
                    <div>
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Excelencia en Rentabilidad
                        </p>

                        <h2 className="text-6xl font-bold leading-tight">
                            Crecimiento rentable y sostenible
                        </h2>
                    </div>

                    <div className="space-y-5">
                        {benefits.map((item) => (
                            <div
                                key={item}
                                className="bg-[#111827] rounded-2xl p-6 border border-white/5"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}