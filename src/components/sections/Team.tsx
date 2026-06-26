"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import TeamCard from "../ui/TeamCard";
import { team } from "@/data/team";
import Reveal from "../ui/Reveal";

export default function Team() {
    return (
        <section id="team" className="py-40">
            <Container>
                <Reveal>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Nuestro Equipo
                        </p>

                        <h2 className="text-5xl md:text-6xl font-bold max-w-4xl mb-6">
                            Ejecutivos que han liderado la transformación
                            de empresas en Latinoamérica
                        </h2>

                        <p className="text-slate-400 text-xl max-w-3xl mb-20">
                            Experiencia real en finanzas, estrategia,
                            operaciones y crecimiento empresarial.
                        </p>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {team.map((member) => (
                                <TeamCard
                                    key={member.name}
                                    {...member}
                                />
                            ))}
                        </div>
                    </motion.div>
                </Reveal>
            </Container>
        </section>
    );
}