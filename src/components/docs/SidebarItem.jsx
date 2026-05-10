import { Link } from "react-router-dom";

const SidebarItem = ({ icon, label, active, to }) => {
    const baseClasses = "flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer select-none transition-transform duration-200 hover:translate-x-1";
    const activeClasses = "bg-white text-orange-600 border border-slate-200 shadow-sm";
    const inactiveClasses = "text-slate-600 hover:bg-slate-200/50";

    return (
        <Link to={to} viewTransition className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}>
            <span className="text-[20px]">{icon}</span>
            <span className="font-sans text-[13px] font-medium">{label}</span>
        </Link>
    );
};

export default SidebarItem;
