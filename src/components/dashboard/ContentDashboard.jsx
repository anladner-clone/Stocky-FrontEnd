import { useState, useEffect } from "react";
import { MdOutlineInventory, MdOutlinePayments, MdWarningAmber, MdOutlineLocalShipping, MdOutlineHub } from "react-icons/md";
import StatCard from "./StatCard";
import BranchCard from "./BranchCard";
import TransactionTable from "./TransactionTable";
import AuditModule from "./AuditModule";
import Skeleton from "./Skeleton";

const statsData = [
    {
        id: 1,
        title: "Total Productos",
        value: "12,840",
        icon: <MdOutlineInventory size={26} />,
        trend: "+2.4%",
        colorConfig: {
            iconBg: "bg-blue-50",
            iconText: "text-secondary",
            trendBg: "bg-emerald-50",
            trendText: "text-emerald-600"
        }
    },
    {
        id: 2,
        title: "Valor de Stock",
        value: "$1.42M",
        icon: <MdOutlinePayments size={26} />,
        trendLabel: "Valor Estimado",
        colorConfig: {
            iconBg: "bg-orange-50",
            iconText: "text-accent-orange",
        }
    },
    {
        id: 3,
        title: "Alertas Stock Bajo",
        value: "14",
        icon: <MdWarningAmber size={26} />,
        trend: "Crítico",
        colorConfig: {
            borderLeft: "border-l-4 border-l-error",
            iconBg: "bg-red-50",
            iconText: "text-error",
            trendBg: "bg-red-50",
            trendText: "text-error"
        }
    },
    {
        id: 4,
        title: "Pedidos Pendientes",
        value: "26",
        icon: <MdOutlineLocalShipping size={26} />,
        trend: "8 en camino",
        colorConfig: {
            iconBg: "bg-slate-50",
            iconText: "text-slate-600",
            trendBg: "bg-blue-50",
            trendText: "text-blue-600"
        }
    }
];

const branchesData = [
    {
        id: 1,
        name: "Sucursal Norte",
        address: "Av. Insurgentes Sur 1200",
        status: "Óptimo",
        capacity: 85,
        skus: "4,200",
        colorConfig: {
            statusBg: "bg-emerald-100",
            statusText: "text-emerald-700",
            barColor: "bg-emerald-500"
        }
    },
    {
        id: 2,
        name: "Terminal Guadalajara",
        address: "Parque Industrial El Salto",
        status: "Atención",
        capacity: 92,
        skus: "2,150",
        colorConfig: {
            borderLeft: "border-l-4 border-l-amber-400",
            statusBg: "bg-amber-100",
            statusText: "text-amber-700",
            barColor: "bg-amber-500"
        }
    },
    {
        id: 3,
        name: "Depósito Monterrey",
        address: "Zona Santa Catarina",
        status: "Óptimo",
        capacity: 64,
        skus: "3,400",
        colorConfig: {
            statusBg: "bg-emerald-100",
            statusText: "text-emerald-700",
            barColor: "bg-emerald-500"
        }
    },
    {
        id: 4,
        name: "Almacén Mérida",
        address: "Periférico Norte Km 32",
        status: "Crítico",
        capacity: 98,
        skus: "1,890",
        colorConfig: {
            borderLeft: "border-l-4 border-l-error",
            statusBg: "bg-red-100",
            statusText: "text-red-700",
            barColor: "bg-red-500"
        }
    }
];

const transactionsData = [
    { id: "MOV-8291", productName: "Sensor Industrial X-4", sku: "00921-A", type: "Salida", quantity: "-450 uds.", location: "Terminal GDL", date: "Hoy, 10:45 AM" },
    { id: "MOV-8290", productName: "Panel Solar 450W", sku: "44102-K", type: "Entrada", quantity: "+1,200 uds.", location: "Proveedor Coreano", date: "Hoy, 09:12 AM" },
    { id: "MOV-8289", productName: "Válvula de Control 3\"", sku: "11094-V", type: "Transferencia", quantity: "120 uds.", location: "Sur -> Norte", date: "Ayer, 04:30 PM" }
];

const ContentDashboard = () => {
    const [isLoading, setIsLoading] = useState(true);

    // Simulando una carga de datos de API de 1 segundo
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <section>
                <h2 className="font-headline-lg text-headline-lg text-on-background">Panel de Control</h2>
                <p className="text-body-lg text-on-surface-variant mt-1">Resumen operativo de la red logística central al día de hoy.</p>
            </section>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {isLoading 
                    ? Array(4).fill(0).map((_, i) => (
                        <div key={i} className="bg-white p-6 border border-slate-200 card-shadow rounded-xl h-[140px] flex flex-col justify-between">
                            <div className="flex justify-between">
                                <Skeleton className="w-10 h-10" />
                                <Skeleton className="w-16 h-6" />
                            </div>
                            <div>
                                <Skeleton className="w-24 h-4 mb-2" />
                                <Skeleton className="w-16 h-8" />
                            </div>
                        </div>
                      ))
                    : statsData.map(stat => <StatCard key={stat.id} {...stat} />)
                }
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
                <section className="lg:col-span-2 bg-white border border-slate-200 card-shadow rounded-xl overflow-hidden h-[380px]">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <h3 className="font-headline-sm text-slate-900 flex items-center gap-2">
                            <MdOutlineHub className="text-slate-400" size={22} />
                            Estado de las Sucursales
                        </h3>
                        <button className="text-sm font-bold text-secondary hover:underline transition-all">Ver Mapa Completo</button>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {isLoading
                                ? Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="p-4 border border-slate-100 rounded-lg">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <Skeleton className="w-28 h-5 mb-1" />
                                                <Skeleton className="w-40 h-3" />
                                            </div>
                                            <Skeleton className="w-12 h-5" />
                                        </div>
                                        <div className="flex items-center gap-4 mt-4">
                                            <div className="flex-1">
                                                <div className="flex justify-between mb-1">
                                                    <Skeleton className="w-12 h-2" />
                                                    <Skeleton className="w-6 h-2" />
                                                </div>
                                                <Skeleton className="w-full h-1.5" />
                                            </div>
                                            <div className="text-right">
                                                <Skeleton className="w-8 h-4 mb-1" />
                                                <Skeleton className="w-6 h-2" />
                                            </div>
                                        </div>
                                    </div>
                                  ))
                                : branchesData.map(branch => <BranchCard key={branch.id} {...branch} />)
                            }
                        </div>
                    </div>
                </section>
                
                {isLoading ? (
                    <section className="bg-white border border-slate-200 card-shadow rounded-xl flex flex-col items-center justify-center p-6 h-[380px]">
                         <Skeleton className="w-20 h-20 rounded-full mb-4" />
                         <Skeleton className="w-40 h-6 mb-2" />
                         <Skeleton className="w-60 h-4 mb-1" />
                         <Skeleton className="w-48 h-4 mb-6" />
                         <Skeleton className="w-32 h-10" />
                    </section>
                ) : (
                    <AuditModule />
                )}
                
            </div>

            {isLoading ? (
                 <section className="bg-white border border-slate-200 card-shadow rounded-xl overflow-hidden min-h-[300px]">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <Skeleton className="w-48 h-6" />
                        <div className="flex gap-2">
                            <Skeleton className="w-20 h-8" />
                            <Skeleton className="w-20 h-8" />
                        </div>
                    </div>
                    <div className="p-6 flex flex-col gap-4">
                         {Array(3).fill(0).map((_, i) => (
                             <div key={i} className="flex justify-between items-center pb-4 border-b border-slate-50 last:border-0">
                                 <Skeleton className="w-24 h-4" />
                                 <div className="flex items-center gap-3 w-48">
                                     <Skeleton className="w-8 h-8 rounded" />
                                     <div>
                                        <Skeleton className="w-32 h-4 mb-1" />
                                        <Skeleton className="w-16 h-2" />
                                     </div>
                                 </div>
                                 <Skeleton className="w-24 h-6" />
                                 <Skeleton className="w-16 h-4" />
                                 <Skeleton className="w-28 h-4" />
                                 <Skeleton className="w-24 h-4" />
                             </div>
                         ))}
                    </div>
                 </section>
            ) : (
                <TransactionTable transactions={transactionsData} />
            )}
        </div>
    )
}

export default ContentDashboard