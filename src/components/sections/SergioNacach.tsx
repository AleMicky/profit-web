"use client";

import Image from "next/image";
import Container from "../ui/Container";

export default function SergioNacach() {
    return (
        <section id="sergioNacach" className="py-40 bg-[#0B1220]">
            <Container>
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    <div className="group relative">
                        <div className="relative overflow-hidden rounded-[40px] border border-white/10 hover:border-blue-500/30 transition-all duration-700 hover:shadow-[0_0_80px_rgba(59,130,246,0.12)]">

                            <div className="relative aspect-[4/5]">

                                <Image
                                    src="/team/sergio-nacach.jpg"
                                    alt="Sergio Nacach"
                                    fill
                                    priority
                                    quality={75}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover object-top grayscale transition-all duration-[1200ms] ease-out group-hover:grayscale-0 group-hover:scale-[1.08]"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/30 to-transparent" />

                                <div className="absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent" />

                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="text-blue-400 uppercase tracking-[0.25em] mb-4">
                            CEO SN Consultores
                        </p>

                        <h2 className="text-5xl md:text-6xl font-bold mb-8">
                            Sergio Nacach
                        </h2>

                        <p className="text-slate-300 text-xl leading-relaxed mb-8">
                            Ejecutivo con experiencia en Unilever y Kimberly Clark,
                            liderando operaciones multimillonarias y desarrollando
                            estrategias de crecimiento para empresas líderes de
                            Latinoamérica.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6">

                            <div className="bg-[#111827] p-6 rounded-2xl border border-white/5">
                                <div className="text-4xl font-bold text-blue-400">
                                    70+
                                </div>

                                <p className="text-slate-400 mt-2">
                                    Planeamientos
                                </p>
                            </div>

                            <div className="bg-[#111827] p-6 rounded-2xl border border-white/5">
                                <div className="text-4xl font-bold text-blue-400">
                                    23
                                </div>

                                <p className="text-slate-400 mt-2">
                                    Países
                                </p>
                            </div>

                            <div className="bg-[#111827] p-6 rounded-2xl border border-white/5">
                                <div className="text-4xl font-bold text-blue-400">
                                    USD 4B
                                </div>

                                <p className="text-slate-400 mt-2">
                                    Facturación
                                </p>
                            </div>

                        </div>

                        <div className="mt-10 p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5">
                            Reconocido por la Universidad de Stanford y mencionado en
                            publicaciones de liderazgo empresarial en Latinoamérica.
                        </div>

                    </div>

                </div>
            </Container>
        </section>
    );
}