// components/sections/Alliance.tsx

"use client";

import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function Alliance() {
    return (
        <section id="alliance" className="py-40">
            <Container>
                <Reveal>
                    <div
                        className="relative overflow-hidden rounded-[40px] border border-white/5 bg-gradient-to-br from-blue-500/10 via-slate-900 to-cyan-500/10 p-16"
                    >
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-6">
                            Alianza Estratégica
                        </p>

                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="text-6xl font-bold leading-tight mb-8">
                                    Representantes de
                                    <span className="text-blue-400">
                                        {" "}SN Consultores
                                    </span>
                                    {" "}en Bolivia
                                </h2>

                                <p className="text-slate-300 text-xl leading-relaxed">
                                    Profit Business Partner fue seleccionado para
                                    representar la metodología y experiencia de
                                    SN Consultores, una de las firmas líderes en
                                    planeamiento estratégico en Latinoamérica.
                                </p>
                            </div>

                            <div className="grid gap-6">
                                <div className="bg-black/20 rounded-2xl p-6">
                                    <div className="text-4xl font-bold text-blue-400">
                                        70+
                                    </div>

                                    <p className="text-slate-300 mt-2">
                                        Planeamientos estratégicos ejecutados
                                    </p>
                                </div>

                                <div className="bg-black/20 rounded-2xl p-6">
                                    <div className="text-4xl font-bold text-blue-400">
                                        LATAM
                                    </div>

                                    <p className="text-slate-300 mt-2">
                                        Presencia regional
                                    </p>
                                </div>

                                <div className="bg-black/20 rounded-2xl p-6">
                                    <div className="text-4xl font-bold text-blue-400">
                                        ∞
                                    </div>

                                    <p className="text-slate-300 mt-2">
                                        Seguimiento continuo mediante plataforma digital
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}