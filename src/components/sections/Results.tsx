// components/sections/Results.tsx

"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

const stats = [
    {
        value: 600,
        suffix: "%",
        label: "Incremento en ventas",
    },
    {
        value: 900,
        suffix: "%",
        label: "Incremento utilidad operativa",
    },
    {
        value: 90,
        suffix: "%",
        label: "Market Share alcanzado",
    },
    {
        value: 40,
        suffix: "%",
        label: "Reducción de costos",
    },
];

export default function Results() {
    return (
        <section id="results" className="py-40 bg-[#0B1220]">
            <Container>
                <Reveal>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Resultados
                        </p>

                        <h2 className="text-5xl font-bold mb-16">
                            Resultados extraordinarios
                        </h2>

                        <div className="grid md:grid-cols-4 gap-6">
                            {stats.map((item) => (
                                <div
                                    key={item.label}
                                    className="bg-gradient-to-br from-[#111827] to-[#1b2940] rounded-3xl p-8 border border-white/5"
                                >
                                    <div className="text-5xl font-bold text-blue-400 mb-4">
                                        <CountUp
                                            end={item.value}
                                            duration={3}
                                            suffix={item.suffix}
                                        />
                                    </div>

                                    <p className="text-slate-400">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </Reveal>
            </Container>
        </section>
    );
}