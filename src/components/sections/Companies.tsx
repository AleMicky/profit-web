"use client";

import Container from "../ui/Container";
import LogoStrip from "../ui/LogoStrip";
import Reveal from "../ui/Reveal";


import { companiesRow1, companiesRow2 } from "@/data/companies";

export default function Companies() {
    return (
        <section id="companies" className="py-40 overflow-hidden">
            <Container>
                <Reveal>
                    <div className="text-center mb-20">
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            Empresas
                        </p>

                        <h2 className="text-5xl md:text-6xl font-bold max-w-5xl mx-auto leading-tight">
                            Organizaciones que han confiado
                            en nuestra experiencia
                        </h2>

                        <p className="text-slate-400 text-xl mt-6 max-w-3xl mx-auto">
                            Experiencia construida junto a empresas
                            líderes de distintos sectores en la región.
                        </p>
                    </div>
                </Reveal>
            </Container>

            <LogoStrip logos={companiesRow1} />

            <LogoStrip
                logos={companiesRow2}
                reverse
            />

        </section>
    );
}