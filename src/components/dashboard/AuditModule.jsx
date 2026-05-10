import { BiBarcodeReader } from "react-icons/bi";

const AuditModule = () => {
    return (
        <section className="bg-white border border-slate-200 card-shadow rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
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
    );
};

export default AuditModule;
