import SidebarItem from "./SidebarItem";
import {
    MdRocketLaunch,
    MdMenuBook,
    MdApi,
    MdWebhook,
    MdTerminal,
    MdHelp,
} from "react-icons/md";

const DocsSidebar = ({ activeSection }) => (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-slate-50 border-r border-slate-200 hidden md:flex flex-col p-4 space-y-2 z-40 overflow-y-auto">
        <div className="mb-6 px-4">
            <h2 className="text-lg font-bold text-slate-900">Documentación</h2>
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">v0.0.1</span>
        </div>
        <SidebarItem to="/docs/comenzar" icon={<MdRocketLaunch />} label="Comenzar" active={activeSection === "comenzar"} />
        <SidebarItem to="/docs/guias" icon={<MdMenuBook />} label="Guías" active={activeSection === "guias"} />
        <SidebarItem to="/docs/api" icon={<MdApi />} label="Referencia de la API" active={activeSection === "api"} />
        <SidebarItem to="/docs/webhooks" icon={<MdWebhook />} label="Webhooks" active={activeSection === "webhooks"} />
        <SidebarItem to="/docs/sdks" icon={<MdTerminal />} label="SDKs" active={activeSection === "sdks"} />
        <SidebarItem to="/docs/soporte" icon={<MdHelp />} label="Soporte" active={activeSection === "soporte"} />
    </aside>
);

export default DocsSidebar;
