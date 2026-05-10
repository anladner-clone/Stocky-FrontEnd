import NavBar from "@components/NavBar";
import Footer from "@components/Footer";
import { useParams } from "react-router-dom";
import { MdChevronRight, MdOutlineInventory2, MdAnalytics, MdCode, MdInfo, MdArrowForward } from "react-icons/md";
import DocsSidebar from "@components/docs/DocsSidebar";
import DocsTOC from "@components/docs/DocsTOC";
import FeatureCard from "@components/docs/FeatureCard";

const Docs = () => {
    let { section } = useParams();
    section = section || "guias";

    const formatTitle = (s) => {
        const titles = {
            "comenzar": "Comenzar",
            "guias": "Guías",
            "api": "Referencia de la API",
            "webhooks": "Webhooks",
            "sdks": "SDKs",
            "soporte": "Soporte"
        };
        return titles[s] || "Sección Desconocida";
    };

    return (
        <div className="bg-background min-h-screen">
            <NavBar page="docs" />
            <DocsSidebar activeSection={section} />
            <div className="md:ml-64 flex flex-col min-h-screen">
                <main className="grow pt-24 pb-12 px-8 lg:px-16 max-w-7xl mx-auto w-full">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="flex-1">
                            <nav className="flex items-center gap-2 text-slate-400 text-xs mb-6 uppercase font-semibold tracking-wider">
                                <span>Documentación</span>
                                <MdChevronRight className="text-[14px]" />
                                <span className="text-slate-900">{formatTitle(section)}</span>
                            </nav>
                            
                            <h1 id="vision-general" className="font-headline-lg text-headline-lg text-slate-900 mb-4">
                                {section === "guias" ? "Introducción a Stocky" : formatTitle(section)}
                            </h1>

                            {section === "guias" ? (
                                <>
                                    <p className="font-body-lg text-body-lg text-slate-600 mb-8 max-w-3xl">
                                        Bienvenido a la plataforma de gestión logística líder para operaciones de almacén de alta precisión. Stocky está diseñado para automatizar el control de inventario, optimizar las rutas de picking y proporcionar visibilidad en tiempo real de toda tu cadena de suministro.
                                    </p>

                                    <div id="caracteristicas" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                        <FeatureCard 
                                            icon={<MdOutlineInventory2 />} 
                                            title="Control de Stock" 
                                            description="Gestión granular de SKUs con alertas automáticas de reabastecimiento y trazabilidad total."
                                            isOrange={true}
                                        />
                                        <FeatureCard 
                                            icon={<MdAnalytics />} 
                                            title="Análisis Predictivo" 
                                            description="Algoritmos de IA que predicen la demanda estacional y optimizan el espacio en bodega."
                                            isOrange={false}
                                        />
                                    </div>

                                    <section id="api" className="mb-12">
                                        <h2 className="font-headline-md text-headline-md text-slate-900 mb-6 flex items-center gap-2">
                                            <MdCode className="text-orange-600 text-[24px]" />
                                            Primeros pasos con la API
                                        </h2>
                                        <p className="text-body-md text-slate-600 mb-4">
                                            Para comenzar a integrar Stocky en tu flujo de trabajo, primero debes autenticar tus peticiones utilizando una clave de API generada en tu panel de administración.
                                        </p>
                                        <div className="bg-[#131b2e] rounded-xl overflow-hidden shadow-xl">
                                            <div className="bg-slate-800 px-4 py-2 flex justify-between items-center">
                                                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">GET /v1/inventory/summary</span>
                                                <div className="flex gap-1.5">
                                                    <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                                                    <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                                                    <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                                                </div>
                                            </div>
                                            <pre className="p-6 font-mono text-sm leading-relaxed text-blue-100 overflow-x-auto">
                                                <code>
                                                    <span className="text-orange-400">curl</span> -X GET <span className="text-emerald-400">"https://api.stocky.com/v1/inventory/summary"</span> \
                                                    <br />  -H <span className="text-emerald-400">"Authorization: Token YOUR_API_KEY"</span> \
                                                    <br />  -H <span className="text-emerald-400">"Accept: application/json"</span>
                                                </code>
                                            </pre>
                                        </div>
                                    </section>

                                    <div id="proximos-pasos" className="bg-surface-container-low border-l-4 border-secondary p-6 rounded-r-xl mb-12 flex gap-4">
                                        <MdInfo className="text-secondary text-[24px] shrink-0" />
                                        <div>
                                            <h4 className="font-semibold text-secondary mb-1">¿Necesitas ayuda adicional?</h4>
                                            <p className="text-body-md text-on-secondary-container">Nuestra comunidad de desarrolladores y el equipo de soporte técnico están disponibles 24/7 para ayudarte con integraciones complejas.</p>
                                            <button className="mt-4 text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                                Contactar Soporte <MdArrowForward className="text-sm" />
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="mt-12 text-slate-500 font-body-lg">
                                    <p>Esta sección está actualmente en construcción.</p>
                                    <p>Pronto añadiremos más contenido para <strong>{formatTitle(section)}</strong>.</p>
                                </div>
                            )}
                        </div>
                        {section === "guias" && <DocsTOC />}
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Docs;
