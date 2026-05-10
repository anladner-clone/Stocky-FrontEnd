import NavBar from "@components/NavBar";
import Footer from "@components/Footer";
import { Link } from "react-router-dom";
import { 
    MdSchool, 
    MdOutlineInventory2, 
    MdHomeWork, 
    MdPayments
} from "react-icons/md";

import HelpHero from "@components/help/HelpHero";
import HelpCategoryCard from "@components/help/HelpCategoryCard";
import FAQItem from "@components/help/FAQItem";
import HelpContact from "@components/help/HelpContact";

const HelpCenter = () => {
    return (
        <>
            <NavBar />
            <main className="mt-16">
                <HelpHero />

                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <HelpCategoryCard 
                            isLarge 
                            icon={<MdSchool />} 
                            title="Guía para Principiantes" 
                            description="Todo lo que necesitas saber para empezar a gestionar tu inventario desde cero hoy mismo." 
                            colorClass="orange"
                            buttonText="Ver Guía"
                        />
                        <HelpCategoryCard 
                            icon={<MdOutlineInventory2 />} 
                            title="Gestión de Inventario" 
                            description="Control de stock, movimientos y alertas." 
                            colorClass="blue"
                        />
                        <HelpCategoryCard 
                            icon={<MdHomeWork />} 
                            title="Sucursales" 
                            description="Multisede y asignación de permisos." 
                            colorClass="teal"
                        />
                        <HelpCategoryCard 
                            icon={<MdPayments />} 
                            title="Facturación y Planes" 
                            description="Gestiona tus pagos y suscripciones." 
                            colorClass="purple"
                        />
                        
                        <div className="md:col-span-3 bg-white p-8 border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] rounded-xl group cursor-pointer hover:border-orange-500 transition-colors flex flex-col md:flex-row items-center gap-8">
                            <div className="w-full md:w-1/3">
                                <img 
                                    className="rounded-lg w-full h-40 object-cover shadow-sm" 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqDXmEZSdxFT5K5NAKEmY8vbROoYh8ls0xV2hwqP4nwRG44z7jAimuCA2_Btadlgwsyy9UNj79honaPWmE-CbWGHOwFsJtN3rloogDCUd8r_-ci5KGfvxwe-gHfD29newsPD5LeqEd1rf8IigLD63nVAAbHCByBVwbU9FO7CW5sdmzf5PHBfOew-D0KBDEi4almi5q0YELO6VIp7v1TYZq8v5clwWi3rSM0p77YPe8H9xF8bviWbg_9WKGdXTT2ZVA2iNOx5ETDNu2" 
                                    alt="API Documentation"
                                />
                            </div>
                            <div className="w-full md:w-2/3">
                                <h3 className="font-headline-md text-headline-md text-slate-900 mb-2">Documentación API & Integraciones</h3>
                                <p className="font-body-md text-body-md text-slate-500 mb-4">Conecta Stocky con tu ERP o plataforma de E-commerce mediante nuestras APIs REST.</p>
                                <Link to="/docs" className="inline-block border border-slate-200 px-6 py-2 font-label-md text-label-md rounded-lg hover:bg-slate-50 transition-colors font-bold uppercase tracking-wider">
                                    EXPLORAR DOCUMENTACIÓN
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-slate-50 py-24">
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="font-headline-lg text-headline-lg text-slate-900 mb-4">Preguntas Frecuentes</h2>
                            <p className="font-body-lg text-body-lg text-slate-500">Resoluciones rápidas a las dudas más comunes de nuestros usuarios.</p>
                        </div>
                        <div className="space-y-4">
                            <FAQItem 
                                question="¿Cómo puedo importar mi inventario actual desde Excel?" 
                                answer="Puedes importar tus productos de forma masiva utilizando nuestra plantilla CSV estándar. Solo ve a Configuración > Importar Datos y descarga el formato requerido. Stocky mapeará automáticamente tus columnas para evitar errores de duplicidad."
                            />
                            <FAQItem 
                                question="¿Stocky soporta múltiples monedas?" 
                                answer="Sí, Stocky es una plataforma global. Puedes configurar una moneda base para tu cuenta y definir monedas secundarias para compras internacionales. El sistema actualiza los tipos de cambio diariamente de forma automática."
                            />
                            <FAQItem 
                                question="¿Qué sucede si me quedo sin stock?" 
                                answer="Stocky utiliza un sistema de 'Puntos de Reorden'. Puedes configurar alertas críticas para que el sistema te notifique vía email o app cuando un SKU baje de cierto nivel, permitiéndote generar una orden de compra automáticamente."
                            />
                        </div>
                    </div>
                </section>

                <HelpContact />
            </main>
            <Footer />
        </>
    );
};

export default HelpCenter;
