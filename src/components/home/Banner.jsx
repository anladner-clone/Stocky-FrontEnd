import { Link } from "react-router-dom"

const Banner = () => {
    return (
        <section className="py-24 px-6 bg-background">
            <div className="max-w-5xl mx-auto bg-primary-container rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-orange/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
                <h2 className="font-headline-lg text-white text-4xl mb-8 relative z-10">¿Listo para transformar su logística?</h2>
                <p className="text-on-primary-container font-body-lg mb-10 text-balance mx-auto relative z-10">Únase a miles de operadores que han escalado sus negocios con la plataforma de inventario inteligente de Stocky.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                    <Link to="#" className="bg-accent-orange text-white px-10 py-4 rounded-xl font-headline-sm hover:brightness-110 shadow-lg active:scale-95 transition-all">Empezar ahora</Link>
                    <Link to="/contact" className="bg-transparent border border-on-primary-container text-white px-10 py-4 rounded-xl font-headline-sm hover:bg-white/10 active:scale-95 transition-all">Solicitar Demo</Link>
                </div>
            </div>
        </section>
    )
}

export default Banner