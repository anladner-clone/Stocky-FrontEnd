import { Link } from "react-router-dom"
import { LuArrowRight } from "react-icons/lu";

const Hero = () => {
    return (
        <section className="relative bg-surface-container-lowest overflow-hidden py-10 md:py-2">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="z-10">
                    <h1 className="font-headline-lg text-4xl md:text-6xl text-on-surface mb-6 leading-[1.1] text-pretty">
                        Gestione su inventario en <span className="text-accent-orange">todas sus sucursales</span> desde un solo lugar.
                    </h1>
                    <p className="font-body-lg text-on-surface-variant mb-10">
                        Optimice la logística, reduzca costos y obtenga visibilidad absoluta de sus niveles de stock con el sistema de gestión multisede más intuitivo del mundo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/contact"
                            className="group bg-accent-orange text-white px-8 py-4 rounded-xl font-headline-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg active:scale-[0.98]">
                            Contactanos
                            <span className="group-hover:translate-x-1 transition-transform duration-300">
                                <LuArrowRight size={25} />
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="relative lg:h-150 flex items-center justify-center">
                    <div className="relative w-full h-100 md:h-125 bg-surface-container-high rounded-full overflow-hidden border border-outline-variant card-shadow">
                        <img alt="Interior de almacén logístico" className="w-full h-full object-cover opacity-90 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpOP-GDVc2SisMz3wNu3rueUB2pmppq34ZmRs-0RgmAT4pJxeNf00WGmGs90JPnddvpeceFWd1-ZThRwDIb5Hveo3b6aOSTrrLckElaOhUox55sfpqStC8VbEaPE7RbQ0ULNJwxW9-ovdXWOlFTWj9HQNVzxDWFc2-FkfW3zaitvsN4ETRrX1kvWruQibVly52gdpYeQBr4Kkg24OE_yOntjbhWSfcU72Bs0fBGrD78YjcYfU4sIBOx4gS34vjygbjI8MQAf4soScT" />
                        <div className="absolute inset-0 bg-linear-to-tr from-primary-container/40 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero