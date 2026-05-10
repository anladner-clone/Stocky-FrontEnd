import { MdOutlineInventory, MdOutlinePayments, MdWarningAmber, MdOutlineLocalShipping } from "react-icons/md";
import { MdOutlineHub, MdFilterList, MdOutlineFileDownload } from "react-icons/md";
import { MdNorthEast, MdSouthWest, MdSwapHoriz } from "react-icons/md";
import { BiBarcodeReader } from "react-icons/bi";
import { FiPackage } from "react-icons/fi";

const ContentDashboard = () => {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <section>
                <h2 className="font-headline-lg text-headline-lg text-on-background">Panel de Control</h2>
                <p className="text-body-lg text-on-surface-variant mt-1">Resumen operativo de la red logística central al día de hoy.</p>
            </section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                <div className="bg-white p-6 border border-slate-200 card-shadow rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-secondary">
                            <MdOutlineInventory size={26}/>
                        </div>
                        <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded">+2.4%</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Total Productos</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">12,840</p>
                </div>
                <div className="bg-white p-6 border border-slate-200 card-shadow rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div
                            className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-accent-orange">
                            <MdOutlinePayments size={26} />
                        </div>
                        <span className="text-slate-400 text-xs font-medium">Valor Estimado</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Valor de Stock</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">$1.42M</p>
                </div>
                <div className="bg-white p-6 border border-slate-200 card-shadow rounded-xl border-l-4 border-l-error">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-error">
                            <MdWarningAmber size={26} />
                        </div>
                        <span className="text-error text-xs font-bold bg-red-50 px-2 py-1 rounded">Crítico</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Alertas Stock Bajo</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">14</p>
                </div>
                <div className="bg-white p-6 border border-slate-200 card-shadow rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600">
                            <MdOutlineLocalShipping size={26}/>
                        </div>
                        <span className="text-blue-600 text-xs font-bold bg-blue-50 px-2 py-1 rounded">8 en camino</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Pedidos Pendientes</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">26</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
                <section className="lg:col-span-2 bg-white border border-slate-200 card-shadow rounded-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <h3 className="font-headline-sm text-slate-900 flex items-center gap-2">
                            <MdOutlineHub className="text-slate-400" size={22} />
                            Estado de las Sucursales
                        </h3>
                        <button className="text-sm font-bold text-secondary hover:underline transition-all">Ver Mapa
                            Completo</button>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                className="p-4 border border-slate-100 rounded-lg hover:border-secondary-container transition-colors group">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-bold text-slate-900 group-hover:text-secondary">Sucursal Norte</h4>
                                        <p className="text-xs text-slate-500">Av. Insurgentes Sur 1200</p>
                                    </div>
                                    <span
                                        className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded">Óptimo</span>
                                </div>
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                            <span>Capacidad</span>
                                            <span>85%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-emerald-500 h-full w-[85%]"></div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-900">4,200</p>
                                        <p className="text-[10px] text-slate-400">SKUs</p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="p-4 border border-slate-100 rounded-lg border-l-4 border-l-amber-400 hover:border-secondary-container transition-colors group">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-bold text-slate-900 group-hover:text-secondary">Terminal
                                            Guadalajara</h4>
                                        <p className="text-xs text-slate-500">Parque Industrial El Salto</p>
                                    </div>
                                    <span
                                        className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase rounded">Atención</span>
                                </div>
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                            <span>Capacidad</span>
                                            <span>92%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-amber-500 h-full w-[92%]"></div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-900">2,150</p>
                                        <p className="text-[10px] text-slate-400">SKUs</p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="p-4 border border-slate-100 rounded-lg hover:border-secondary-container transition-colors group">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-bold text-slate-900 group-hover:text-secondary">Depósito
                                            Monterrey</h4>
                                        <p className="text-xs text-slate-500">Zona Santa Catarina</p>
                                    </div>
                                    <span
                                        className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded">Óptimo</span>
                                </div>
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                            <span>Capacidad</span>
                                            <span>64%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-emerald-500 h-full w-[64%]"></div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-900">3,400</p>
                                        <p className="text-[10px] text-slate-400">SKUs</p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="p-4 border border-slate-100 rounded-lg border-l-4 border-l-error hover:border-secondary-container transition-colors group">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-bold text-slate-900 group-hover:text-secondary">Almacén Mérida
                                        </h4>
                                        <p className="text-xs text-slate-500">Periférico Norte Km 32</p>
                                    </div>
                                    <span
                                        className="px-2 py-1 bg-red-100 text-red-700 text-[10px] font-bold uppercase rounded">Crítico</span>
                                </div>
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                            <span>Capacidad</span>
                                            <span>98%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-red-500 h-full w-[98%]"></div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-slate-900">1,890</p>
                                        <p className="text-[10px] text-slate-400">SKUs</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section
                    className="bg-white border border-slate-200 card-shadow rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                    <img alt="Stocky Warehouse"
                        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
                        data-alt="Modern logistics warehouse interior with tall shelves neatly organized with pallets and bright professional lighting"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCdk8XbI1eFjYpNE1kU6mC7fEpB_gZitetUcSwKwe5O2sQHh1_ymKjA6rTOWm6QSWTK5BtQTfUuCV1tmo4rQ78gpxzAbn1pmaHJYH0bEMSucwWLt82hY8yE6kwQajjpOZMYi5qRh-mKuVntxD1r8ZeDVnSUD8CRG5lywNUrwrgXKbn2xIO6fuIvifNI8LBnPfl-AXTVgJjPULERva3miqSCRMmJ3i7_UZmuoEIwJwo6Q56gaVQRKzHrlGbsjK8EuQk6xLbXLYxNfs4" />
                    <div className="relative z-10">
                        <div
                            className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-accent-orange">
                            <BiBarcodeReader size={32} />
                        </div>
                        <h4 className="font-bold text-slate-900 text-lg">Módulo de Auditoría</h4>
                        <p className="text-sm text-slate-500 mt-2">Realiza conteos cíclicos y auditorías de inventario
                            directamente desde tu móvil.</p>
                        <button
                            className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-all">Iniciar
                            Escaneo</button>
                    </div>
                </section>
            </div>
            <section className="bg-white border border-slate-200 card-shadow rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-headline-sm text-slate-900">Movimientos Recientes</h3>
                    <div className="flex gap-2">
                        <button
                            className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
                            <MdFilterList className="text-slate-600" size={20}/>
                            Filtrar
                        </button>
                        <button
                            className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
                            <MdOutlineFileDownload className="text-slate-600" size={20}/>
                            Exportar
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID
                                    Movimiento</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Producto
                                </th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo
                                </th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cantidad
                                </th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    Origen/Destino</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs text-slate-600">MOV-8291</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                                            <FiPackage className="text-slate-400" size={22}/>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Sensor Industrial X-4</p>
                                            <p className="text-[10px] text-slate-400">SKU: 00921-A</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-blue-50 text-blue-700">
                                        <MdNorthEast size={24}/> Salida
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-900">-450 uds.</td>
                                <td className="px-6 py-4 text-sm text-slate-600">Terminal GDL</td>
                                <td className="px-6 py-4 text-sm text-slate-500">Hoy, 10:45 AM</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs text-slate-600">MOV-8290</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                                            <FiPackage className="text-slate-400" size={22}/>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Panel Solar 450W</p>
                                            <p className="text-[10px] text-slate-400">SKU: 44102-K</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-emerald-50 text-emerald-700">
                                        <MdSouthWest size={24}/> Entrada
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-900">+1,200 uds.</td>
                                <td className="px-6 py-4 text-sm text-slate-600">Proveedor Coreano</td>
                                <td className="px-6 py-4 text-sm text-slate-500">Hoy, 09:12 AM</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs text-slate-600">MOV-8289</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                                            <FiPackage className="text-slate-400" size={22}/>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Válvula de Control 3"</p>
                                            <p className="text-[10px] text-slate-400">SKU: 11094-V</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-slate-50 text-slate-700">
                                        <MdSwapHoriz size={24}/> Transferencia
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-slate-900">120 uds.</td>
                                <td className="px-6 py-4 text-sm text-slate-600">Sur -&gt; Norte</td>
                                <td className="px-6 py-4 text-sm text-slate-500">Ayer, 04:30 PM</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 text-center">
                    <button className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Ver
                        historial completo de movimientos</button>
                </div>
            </section>
        </div>
    )
}

export default ContentDashboard