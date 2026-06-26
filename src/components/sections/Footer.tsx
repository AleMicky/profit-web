// components/sections/Footer.tsx

import Container from "../ui/Container";
import ReactCountryFlag from "react-country-flag";

const offices = [
    {
        country: "Bolivia",
        code: "BO",
        phones: ["+591 72146021", "+591 72130739"],
    },
    {
        country: "México",
        code: "MX",
        phones: ["+52 55 7888 2972"],
    },
    {
        country: "Colombia",
        code: "CO",
        phones: ["+57 322 5393479"],
    },
];

export default function Footer() {
    return (
        <footer
            id="footer"
            className="relative border-t border-white/5 bg-[#050816]"
        >
            <Container>
                <div className="py-24">

                    <div className="grid lg:grid-cols-2 gap-20">

                        <div>
                            <p className="text-blue-400 uppercase tracking-[0.3em] mb-4">
                                Profit Business Partner
                            </p>

                            <h3 className="text-4xl md:text-5xl font-bold mb-6">
                                Presencia Estratégica
                                <br />
                                en Latinoamérica
                            </h3>

                            <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                                Acompañamos organizaciones en procesos de transformación,
                                mejora de rentabilidad y crecimiento sostenible desde una
                                perspectiva regional y ejecutiva.
                            </p>

                            <div className="flex gap-4 mt-10">
                                <div className="h-px w-20 bg-blue-500" />
                                <div className="h-px w-20 bg-cyan-500" />
                            </div>
                        </div>

                        <div>
                            <p className="text-blue-400 uppercase tracking-[0.25em] mb-8">
                                Contacto Regional
                            </p>

                            <div className="grid gap-6">

                                {offices.map((office) => (
                                    <div
                                        key={office.country}
                                        className="group bg-[#0B1220] border border-white/5 rounded-3xl p-7 transition-all duration-500 hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                                    >
                                        <div className="flex items-center gap-4 mb-5">
                                            <ReactCountryFlag
                                                countryCode={office.code}
                                                svg
                                                style={{
                                                    width: "2rem",
                                                    height: "2rem",
                                                }}
                                            />

                                            <div>
                                                <h4 className="text-xl font-semibold">
                                                    {office.country}
                                                </h4>

                                                {/* <p className="text-slate-500 text-sm">
                                                    Oficina Regional
                                                </p> */}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {office.phones.map((phone) => (
                                                <div
                                                    key={phone}
                                                    className="flex items-center gap-3"
                                                >
                                                    <div className="w-2 h-2 rounded-full bg-blue-500" />

                                                    <span className="text-slate-300 tracking-wide">
                                                        {phone}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>

                    </div>

                    <div className="mt-20 pt-8 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-6">

                        <p className="text-slate-500 text-sm">
                            © 2026 Profit Business Partner. Todos los derechos reservados.
                        </p>

                        <div className="flex items-center gap-4 text-slate-500 text-sm">
                            <span>Excellence</span>
                            <span>•</span>
                            <span>Strategy</span>
                            <span>•</span>
                            <span>Growth</span>
                        </div>

                    </div>

                </div>
            </Container>
        </footer>
    );
}