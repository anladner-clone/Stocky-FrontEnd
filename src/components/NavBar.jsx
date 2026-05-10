import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const NavBar = ({ page }) => {
    const { isAuthenticated } = useAuth();

    return (
        <nav>
            <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm h-16 flex items-center">
                <div className="flex justify-between items-center px-6 max-w-7xl mx-auto w-full">
                    <Link
                        to="/"
                        viewTransition
                        className="text-2xl font-black tracking-tighter text-slate-900 transition-all duration-200 hover:text-orange-600 active:scale-95">
                        Stocky
                    </Link>
                    <div className="flex items-center gap-4">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                viewTransition
                                className="sm:text-slate-600 sm:hover:bg-slate-100 sm:bg-transparent px-4 py-2 rounded-lg transition-all duration-200 font-['Inter'] text-sm font-medium active:scale-95 bg-orange-600 text-white hover:bg-orange-700">
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                viewTransition
                                className="sm:text-slate-600 sm:hover:bg-slate-100 sm:bg-transparent px-4 py-2 rounded-lg transition-all duration-200 font-['Inter'] text-sm font-medium active:scale-95 bg-orange-600 text-white hover:bg-orange-700">
                                Ingresar
                            </Link>
                        )}

                        {page === "contact" ? (
                            <Link
                                to="/"
                                viewTransition
                                className="hidden sm:block bg-orange-600 text-white px-5 py-2 rounded-lg font-['Inter'] text-sm font-medium hover:bg-orange-700 transition-all duration-200 active:scale-95 shadow-md">
                                Inicio
                            </Link>
                        ) : (
                            <Link
                                to="/contact"
                                viewTransition
                                className="hidden sm:block bg-orange-600 text-white px-5 py-2 rounded-lg font-['Inter'] text-sm font-medium hover:bg-orange-700 transition-all duration-200 active:scale-95 shadow-md">
                                Contactanos
                            </Link>
                        )}
                    </div>
                </div>
            </header>
        </nav>
    )
}

export default NavBar