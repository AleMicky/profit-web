// components/sections/Presence.tsx

"use client";

import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

const countries = [
    {
        country: "Bolivia",
        description: "Consultoría estratégica y transformación empresarial.",
    },
    {
        country: "México",
        description: "Desarrollo de negocios y excelencia operativa.",
    },
    {
        country: "Colombia",
        description: "Planeamiento estratégico y crecimiento sostenible.",
    },
];

export default function Presence() {
    return (
        <section id="presence" className="py-40 bg-[#0B1220]">
            <Container>
                <Reveal>
                    <div className="text-center mb-20">
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Presencia Regional
                        </p>

                        <h2 className="text-6xl font-bold">
                            Experiencia en Latinoamérica
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {countries.map((country) => (
                            <div
                                key={country.country}
                                className="rounded-3xl border border-white/5 bg-[#111827] p-10"
                            >
                                <h3 className="text-3xl font-bold mb-4">
                                    {country.country}
                                </h3>

                                <p className="text-slate-400">
                                    {country.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}