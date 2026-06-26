"use client";

import Image from "next/image";

type Props = {
    name: string;
    role: string;
    experience: string;
    image: string;
};

export default function TeamCard({
    name,
    role,
    experience,
    image,
}: Props) {
    return (
        <article className="group relative overflow-hidden rounded-[32px] border border-white/5 bg-[#0B1220] transition-all duration-700 hover:border-blue-500/30 hover:shadow-[0_0_80px_rgba(59,130,246,0.12)]">
            <div className="relative h-[700px]">
                <Image
                    src={image}
                    alt={name}
                    fill
                    quality={75}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top grayscale transition-all duration-[1200ms] ease-out group-hover:grayscale-0 group-hover:scale-[1.08]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent" />

                <div className="absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent" />

                <div className="absolute left-0 right-0 bottom-0 p-8 md:p-10">
                    <div className="translate-y-6 opacity-80 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="text-blue-400 uppercase tracking-[0.25em] text-xs mb-3">
                            Leadership Team
                        </p>

                        <h3 className="text-3xl md:text-4xl font-bold">
                            {name}
                        </h3>

                        <p className="text-blue-300 mt-3">
                            {role}
                        </p>

                        <div className="flex gap-3 mt-6 mb-6">
                            <div className="h-px w-10 bg-blue-500" />
                            <div className="h-px w-10 bg-cyan-500" />
                        </div>

                        <p className="text-slate-300 leading-relaxed max-w-md">
                            {experience}
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}