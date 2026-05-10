import { MdSearch } from "react-icons/md";

const HelpHero = () => (
    <section className="relative py-20 bg-[#131b2e] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-headline-lg text-headline-lg text-white mb-8 tracking-tighter">Centro de Ayuda</h1>
            <p className="font-body-lg text-body-lg text-on-primary-container mb-12 max-w-2xl mx-auto">Encuentra respuestas rápidas y guías detalladas para optimizar la logística de tu negocio con Stocky.</p>
            <div className="relative max-w-2xl mx-auto">
                <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-[24px]" />
                <input 
                    className="w-full pl-12 pr-4 py-5 bg-white text-slate-900 rounded-xl border-none focus:ring-4 focus:ring-secondary/20 font-body-lg shadow-xl outline-none" 
                    placeholder="¿En qué podemos ayudarte?" 
                    type="text"
                />
            </div>
        </div>
    </section>
);

export default HelpHero;
