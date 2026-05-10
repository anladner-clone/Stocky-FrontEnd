import { IoIosMore } from "react-icons/io";
import { FaStoreAlt } from "react-icons/fa";
import { CiLocationOn, CiCircleCheck } from "react-icons/ci";

const BranchManagement = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1 order-2 lg:order-1">
                    <div className="bg-background p-4 rounded-2xl border border-slate-200 card-shadow">
                        <div className="bg-white rounded-xl p-6 border border-slate-100">
                            <div className="flex justify-between items-center mb-8">
                                <h4 className="font-headline-sm">Resumen de Sucursales</h4>
                                <span className="text-slate-400" data-icon="more_horiz">
                                    <IoIosMore size={25} />
                                </span>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-white">
                                            <FaStoreAlt size={25} />
                                        </div>
                                        <div>
                                            <div className="font-body-lg font-semibold text-sm sm:text-lg">Hub Logístico Centro</div>
                                            <div className="text-xs text-slate-500">ID: WH-00124</div>
                                        </div>
                                    </div>
                                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-bold text-center">EN STOCK</div>
                                </div>
                                <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center text-slate-500">
                                            <CiLocationOn size={25} strokeWidth={1} />
                                        </div>
                                        <div>
                                            <div className="font-body-lg font-semibold text-sm sm:text-lg">Distribución Este</div>
                                            <div className="text-xs text-slate-500">ID: WH-00982</div>
                                        </div>
                                    </div>
                                    <div className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs font-bold text-center">STOCK BAJO</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-1 order-1 lg:order-2">
                    <h2 className="font-headline-lg text-4xl mb-6">Control Total de su Red de Sucursales</h2>
                    <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed">
                        Deje de alternar entre múltiples herramientas. Stocky ofrece un panel unificado que agrega datos de cada sucursal, permitiéndole tomar decisiones informadas sobre la distribución de inventario al instante.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-4">
                            <span className="text-accent-orange mt-1" data-icon="check_circle">
                                <CiCircleCheck size={25} strokeWidth={1.2} />
                            </span>
                            <div>
                                <strong className="block font-body-lg">Catálogo Unificado de Productos</strong>
                                <span className="text-on-surface-variant text-body-md">Estandarice SKUs en toda su organización para informes sin errores.</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="text-accent-orange mt-1" data-icon="check_circle">
                                <CiCircleCheck size={25} strokeWidth={1.2} />
                            </span>
                            <div>
                                <strong className="block font-body-lg">Permisos Basados en Roles</strong>
                                <span className="text-on-surface-variant text-body-md">Control de acceso granular para personal de almacén, gerentes y ejecutivos.</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default BranchManagement