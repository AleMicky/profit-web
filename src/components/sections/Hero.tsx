"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

export default function Hero() {
    return (
        <section id="hero" className="min-h-screen flex items-center">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <p className="text-blue-400 uppercase tracking-[0.3em] mb-6">
                        Profit Business Partner
                    </p>

                    <h1 className="text-7xl md:text-9xl font-bold max-w-5xl leading-none bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                        Transformamos rentabilidad
                        <br />
                        en crecimiento sostenible
                    </h1>

                    <div className="flex gap-4 mt-10">
                        <div className="h-px w-20 bg-blue-500" />
                        <div className="h-px w-20 bg-cyan-500" />
                    </div>

                    <p className="text-slate-400 text-xl mt-8 max-w-2xl leading-relaxed">
                        Consultoría estratégica enfocada en maximizar resultados,
                        optimizar operaciones y acelerar el crecimiento empresarial.
                    </p>
                </motion.div>
            </Container>
        </section>
    );
}