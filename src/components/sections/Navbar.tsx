"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const headerClass = scrolled
        ? "fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-xl bg-black/30 border-b border-white/5"
        : "fixed top-0 left-0 right-0 z-50 transition-all duration-500";

    return (
        <header className={headerClass}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="h-20 flex items-center justify-between">
                    <div className="font-semibold tracking-wide">
                        Profit Business Partner
                    </div>

                    <nav className="hidden md:flex gap-10 text-sm text-slate-300">
                        <a href="#results">Resultados</a>
                        <a href="#team">Equipo</a>
                        <a href="#services">Servicios</a>
                        <a href="#alliance">Alianza</a>
                        <a href="#companies">Empresas</a>
                    </nav>
                </div>
            </div>
        </header>
    );
}