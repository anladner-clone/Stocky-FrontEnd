import { Link } from "react-router-dom"
import { CiShare2 } from "react-icons/ci";
import { MdLanguage } from "react-icons/md";

const Footer = () => {
    return (
        <footer className="bg-slate-50 w-full py-12 border-t border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto items-start">
                <div className="col-span-1 md:col-span-1">
                    <div className="text-lg font-bold text-slate-900 mb-4">Stocky</div>
                    <p className="text-slate-500 text-body-md mb-6">Potenciando las cadenas de suministro globales con precisión y claridad.</p>
                    <div className="flex gap-4">
                        <span className="text-slate-400 cursor-pointer hover:text-accent-orange">
                            <MdLanguage size={25} />
                        </span>
                        <span className="text-slate-400 cursor-pointer hover:text-accent-orange">
                            <CiShare2 size={25} strokeWidth={1} />
                        </span>
                    </div>
                </div>
                <div>
                    <h4 className="font-['Inter'] text-xs uppercase tracking-widest font-semibold text-orange-600 mb-6">Recursos</h4>
                    <ul className="space-y-3">
                        <li>
                            <Link to="/docs" viewTransition className="text-slate-500 text-body-md hover:text-orange-600 transition-colors">
                                Documentación API
                            </Link>
                        </li>
                        <li>
                            <Link to="/help" viewTransition className="text-slate-500 text-body-md hover:text-orange-600 transition-colors">
                                Centro de Ayuda
                            </Link>
                        </li>
                        <li>
                            <Link to="/support" viewTransition className="text-slate-500 text-body-md hover:text-orange-600 transition-colors">
                                Soporte Técnico
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-['Inter'] text-xs uppercase tracking-widest font-semibold text-orange-600 mb-6">Legal</h4>
                    <ul className="space-y-3">
                        <li>
                            <Link to="/privacy" viewTransition className="text-slate-500 text-body-md hover:text-orange-600 transition-colors">
                                Política de Privacidad
                            </Link>
                        </li>
                        <li>
                            <Link to="/terms" viewTransition className="text-slate-500 text-body-md hover:text-orange-600 transition-colors">
                                Términos de Servicio
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-['Inter'] text-xs uppercase tracking-widest font-semibold text-orange-600 mb-6">Boletín</h4>
                    <p className="text-slate-500 text-xs mb-4">Reciba análisis logísticos mensuales.</p>
                    <div className="flex border border-slate-300 rounded overflow-hidden">
                        <input className="w-full px-3 py-2 text-xs focus:outline-none" placeholder="Correo electrónico" type="email" />
                        <button className="bg-slate-900 text-white px-3 py-2 text-xs font-bold uppercase">Unirse</button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-8 mt-12 pt-8 border-t border-slate-200 text-center flex flex-col gap-3">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">© 2026 Stocky Inventory Management. Todos los derechos reservados.</p>
                <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
                    Producto desarrollado por: <Link to="https://linkedin.com/in/anladner" target="_blank" rel="noopener noreferrer" className="text-accent-orange">Ariel Ladner</Link>
                </p>
            </div>
        </footer>
    )
}

export default Footer