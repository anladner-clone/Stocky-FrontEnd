import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const DocsTOC = () => {
    const { pathname, hash } = useLocation();
    const [activeHash, setActiveHash] = useState(hash || "#vision-general");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveHash(`#${entry.target.id}`);
                    }
                });
            },
            { rootMargin: "-20% 0px -70% 0px" }
        );

        const ids = ["vision-general", "caracteristicas", "api", "ejemplos", "proximos-pasos"];
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [pathname]);

    useEffect(() => {
        if (hash) {
            const element = document.getElementById(hash.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [hash]);

    const tocLinks = [
        { id: "#vision-general", label: "Visión General" },
        { id: "#caracteristicas", label: "Características Clave" },
        { id: "#api", label: "Autenticación API" },
        { id: "#ejemplos", label: "Ejemplos de Código" },
        { id: "#proximos-pasos", label: "Próximos Pasos" },
    ];

    return (
        <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">En esta página</h4>
                <ul className="space-y-3 border-l border-slate-200 pl-4">
                    {tocLinks.map((link) => (
                        <li key={link.id}>
                            <Link
                                to={`${pathname}${link.id}`}
                                className={`text-sm block transition-all duration-200 ${
                                    activeHash === link.id
                                        ? "text-orange-600 font-bold border-l-2 border-orange-600 ml-[-18px] pl-4"
                                        : "text-slate-500 hover:text-slate-900"
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-12 p-5 bg-linear-to-br from-slate-900 to-secondary rounded-xl relative overflow-hidden group">
                    <img
                        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
                        alt="Webinar de API"
                        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                    />
                    <div className="relative z-10">
                        <h5 className="text-white font-bold mb-2">Webinar de API</h5>
                        <p className="text-blue-100 text-[12px] mb-4">Únete a nuestra sesión en vivo sobre optimización de rutas.</p>
                        <button className="w-full py-2 bg-orange-600 text-white rounded text-xs font-bold hover:bg-orange-500 transition-colors">Reservar plaza</button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default DocsTOC;
