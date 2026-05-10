import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import {
    MdOutlineDashboard,
    MdOutlineInventory2,
    MdLocationCity,
    MdOutlineNotificationImportant,
    MdOutlineAnalytics,
} from "react-icons/md";
import { MdAdd, MdOutlineSettings, MdOutlineLogout } from "react-icons/md";

const SideBar = ({handleChange, active}) => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [classes, setClasses] = useState(
        "bg-orange-50 text-orange-600 border-r-4 border-orange-600 font-medium",
    );

    const baseClasses =
        "flex items-center gap-3 px-4 py-3 cursor-pointer transition-all";
    const deactiveClasses =
        "text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg";

    const handleLogout = () => {
        toast.promise(
            new Promise(resolve => setTimeout(resolve, 550)),
            {
                loading: "Cerrando sesión...",
                success: "Sesión cerrada",
                error: "Error al cerrar sesión",
            },
            {
                toasterId:"logout"
            }
        )
        setTimeout(() => {
            logout();
            navigate("/", { viewTransition: true });
        }, 1250);
    };

    return (
        <aside className="hidden md:flex h-screen w-64 border-r border-slate-200 bg-white fixed left-0 top-0 flex-col py-6 px-4 gap-2 z-50">
            <Link to="/dashboard" viewTransition className="px-2 mb-8">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                    Stocky
                </h1>
                <p className="text-xs text-slate-500 font-label-sm mt-1 uppercase tracking-widest">
                    Logística Central
                </p>
            </Link>
            <nav className="flex-1 flex flex-col gap-1">
                <button
                    className={`${baseClasses} ${active === "dashboard" ? classes : deactiveClasses}`}
                    onClick={() => handleChange("dashboard")}
                >
                    <MdOutlineDashboard size={24} />
                    <span>Panel Principal</span>
                </button>
                <button
                    className={`${baseClasses} ${active === "inventory" ? classes : deactiveClasses}`}
                    onClick={() => handleChange("inventory")}
                >
                    <MdOutlineInventory2 size={24} />
                    <span>Inventario</span>
                </button>
                <button
                    className={`${baseClasses} ${active === "branch" ? classes : deactiveClasses}`}
                    onClick={() => handleChange("branch")}
                >
                    <MdLocationCity size={24} />
                    <span>Sucursales</span>
                </button>
                <button
                    className={`${baseClasses} ${active === "alert" ? classes : deactiveClasses}`}
                    onClick={() => handleChange("alert")}
                >
                    <MdOutlineNotificationImportant size={24} />
                    <span>Alertas de Stock</span>
                </button>
                <button
                    className={`${baseClasses} ${active === "logs" ? classes : "text-slate-600 hover:bg-slate-100 rounded-lg"}`}
                    onClick={() => handleChange("logs")}
                >
                    <MdOutlineAnalytics size={24} />
                    <span>Reportes</span>
                </button>
            </nav>
            <div className="mt-auto flex flex-col gap-1 pt-6 border-t border-slate-100">
                <button className="w-full bg-accent-orange text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 mb-4 hover:brightness-110 active:scale-95 transition-all cursor-pointer">
                    <MdAdd size={24} />
                    <span>Nueva Orden</span>
                </button>
                <a
                    className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    href="#"
                >
                    <MdOutlineSettings size={24} />
                    <span>Configuración</span>
                </a>
                <button
                    className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    onClick={handleLogout}
                >
                    <MdOutlineLogout size={24} />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
            <Toaster position="top-center" toasterId="logout" toastOptions={{
                success: {
                    duration: 600,
                }
            }}/>
        </aside>
    );
};

export default SideBar;
