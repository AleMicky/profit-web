"use client";

import Image from "next/image";

type Props = {
    logos: string[];
    reverse?: boolean;
};

export default function LogoStrip({
    logos,
    reverse = false,
}: Props) {
    const duplicated = [...logos, ...logos];

    return (
        <div className="overflow-hidden py-8">
            <div
                className={`flex gap-16 w-max ${reverse ? "animate-scroll-reverse" : "animate-scroll"
                    }`}
            >
                {duplicated.map((logo, index) => (
                    <div
                        key={`${logo}-${index}`}
                        className="group shrink-0 flex items-center justify-center w-[240px] h-[140px]"
                    >
                        <div className="relative w-[180px] h-[90px]">
                            <Image
                                src={logo}
                                alt="Empresa"
                                fill
                                sizes="180px"
                                quality={75}
                                className="object-contain grayscale opacity-40 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}