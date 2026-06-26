// components/sections/Problems.tsx

"use client";

import {
    TrendingDown,
    Target,
    Factory,
    Database,
} from "lucide-react";

import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

const problems = [
    {
        icon: TrendingDown,
        title: "Finanzas",
        items: [
            "Disminución de rentabilidad",
            "Flujo de caja afectado",
            "Incremento del endeudamiento",
            "Aumento de gastos",
        ],
    },
    {
        icon: Target,
        title: "Comercial",
        items: [
            "Pérdida de market share",
            "Disminución de ventas",
            "Pricing inadecuado",
            "Canales ineficientes",
        ],
    },
    {
        icon: Factory,
        title: "Operaciones",
        items: [
            "Altos costos",
            "Inventario desbalanceado",
            "Baja productividad",
            "Reprocesos",
        ],
    },
    {
        icon: Database,
        title: "Data & Gestión",
        items: [
            "Silos de información",
            "Datos inconsistentes",
            "Rentabilidad invisible",
            "Proyecciones débiles",
        ],
    },
];

export default function Problems() {
    return (
        <section id="problems" className="py-32">
            <Container>
                <Reveal>
                    <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                        Problemas que resolvemos
                    </p>

                    <h2 className="text-5xl font-bold mb-16">
                        Transformamos desafíos en oportunidades
                    </h2>

                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {problems.map((problem) => {
                            const Icon = problem.icon;

                            return (
                                <div
                                    key={problem.title}
                                    className="bg-[#111827] rounded-3xl p-8 border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_0_50px_rgba(59,130,246,0.15)]"
                                >
                                    <Icon
                                        size={40}
                                        className="text-blue-400 mb-6"
                                    />

                                    <h3 className="text-2xl font-semibold mb-6">
                                        {problem.title}
                                    </h3>

                                    <ul className="space-y-3 text-slate-400">
                                        {problem.items.map((item) => (
                                            <li key={item}>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}