import { MdFilterList, MdOutlineFileDownload, MdNorthEast, MdSouthWest, MdSwapHoriz } from "react-icons/md";
import { FiPackage } from "react-icons/fi";

const getIconForType = (type) => {
    switch (type) {
        case 'Salida': return <MdNorthEast size={24} />;
        case 'Entrada': return <MdSouthWest size={24} />;
        case 'Transferencia': return <MdSwapHoriz size={24} />;
        default: return null;
    }
};

const getBadgeStylesForType = (type) => {
    switch (type) {
        case 'Salida': return "bg-blue-50 text-blue-700";
        case 'Entrada': return "bg-emerald-50 text-emerald-700";
        case 'Transferencia': return "bg-slate-50 text-slate-700";
        default: return "";
    }
};

const TransactionTable = ({ transactions }) => {
    return (
        <section className="bg-white border border-slate-200 card-shadow rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-headline-sm text-slate-900">Movimientos Recientes</h3>
                <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
                        <MdFilterList className="text-slate-600" size={20} />
                        Filtrar
                    </button>
                    <button className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
                        <MdOutlineFileDownload className="text-slate-600" size={20} />
                        Exportar
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID Movimiento</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Producto</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cantidad</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Origen/Destino</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs text-slate-600">{tx.id}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                                            <FiPackage className="text-slate-400" size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{tx.productName}</p>
                                            <p className="text-[10px] text-slate-400">SKU: {tx.sku}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold ${getBadgeStylesForType(tx.type)}`}>
                                        {getIconForType(tx.type)} {tx.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-900">{tx.quantity}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{tx.location}</td>
                                <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 text-center">
                <button className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Ver historial completo de movimientos</button>
            </div>
        </section>
    );
};

export default TransactionTable;
