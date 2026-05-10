import { MdSearch, MdNotificationsNone, MdHistory, MdOutlineHelpOutline } from "react-icons/md";

const TopBar = () => {
    return (
        <header
            className="flex justify-between items-center px-6 h-16 w-full bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
            <div className="flex items-center gap-8 flex-1">
                <div className="relative w-full max-w-md">
                    <span
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                        <MdSearch size={24} />
                    </span>
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus-visible:outline-none focus:ring-2 focus:ring-accent-orange"
                        placeholder="Buscar productos, órdenes o sucursales..." type="text" />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 mr-4 border-r border-slate-200 pr-4">
                    <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative cursor-pointer">
                        <MdNotificationsNone size={26} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-accent-orange rounded-full"></span>
                    </button>
                    <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer">
                        <MdHistory size={26} />
                    </button>
                    <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer">
                        <MdOutlineHelpOutline size={26} />
                    </button>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-slate-900 leading-none">Ariel Ladner</p>
                        <p className="text-xs text-slate-500 mt-1">Gerente de Operaciones</p>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default TopBar