// components/sections/About.tsx

"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function About() {
    return (
        <section id="about" className="py-40 bg-[#0B1220]">
            <Container>
                <Reveal>
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                                Sobre Nosotros
                            </p>

                            <h2 className="text-5xl font-bold leading-tight mb-8">
                                Más de 30 años impulsando crecimiento empresarial
                            </h2>

                            <p className="text-slate-400 text-lg leading-relaxed">
                                Somos una consultora estratégica especializada
                                en reingeniería de negocios orientada a mejorar
                                la rentabilidad y acelerar el crecimiento
                                sostenible de las empresas.
                            </p>

                            <p className="text-slate-400 text-lg leading-relaxed mt-6">
                                Nuestro equipo está conformado por ejecutivos
                                senior con amplia experiencia liderando
                                compañías multinacionales, transformando
                                operaciones, optimizando resultados y
                                construyendo ventajas competitivas sostenibles.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-3xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 p-12"
                        >
                            <div className="text-7xl font-bold text-blue-400">
                                30+
                            </div>

                            <p className="text-xl mt-4 text-slate-300">
                                Años de experiencia acumulada
                            </p>

                            <div className="h-px bg-white/10 my-8" />

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <div className="text-4xl font-bold">
                                        4
                                    </div>

                                    <p className="text-slate-400">
                                        Ejecutivos Senior
                                    </p>
                                </div>

                                <div>
                                    <div className="text-4xl font-bold">
                                        LATAM
                                    </div>

                                    <p className="text-slate-400">
                                        Experiencia regional
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}