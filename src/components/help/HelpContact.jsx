import { MdForum, MdMail, MdChat, MdConfirmationNumber } from "react-icons/md";

const HelpContact = () => (
    <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] overflow-hidden flex flex-col md:flex-row">
            <div className="p-12 md:w-1/2 flex flex-col justify-center">
                <h2 className="font-headline-lg text-headline-lg text-slate-900 mb-6">¿Aún tienes dudas?</h2>
                <p className="font-body-lg text-body-lg text-slate-500 mb-8">Nuestro equipo de soporte técnico está disponible 24/7 para ayudarte a escalar tu logística sin contratiempos.</p>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-secondary/10 p-3 rounded-full">
                            <MdForum className="text-secondary text-[24px]" />
                        </div>
                        <div>
                            <h4 className="font-label-md text-label-md text-slate-900 uppercase font-bold tracking-wider">Chat en Vivo</h4>
                            <p className="font-body-md text-body-md text-slate-500">Tiempo de respuesta: &lt; 5 minutos</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-secondary/10 p-3 rounded-full">
                            <MdMail className="text-secondary text-[24px]" />
                        </div>
                        <div>
                            <h4 className="font-label-md text-label-md text-slate-900 uppercase font-bold tracking-wider">Soporte por Ticket</h4>
                            <p className="font-body-md text-body-md text-slate-500">Ideal para consultas técnicas profundas.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-12 bg-slate-900 text-white md:w-1/2 flex flex-col justify-center items-center text-center">
                <h3 className="font-headline-md text-headline-md mb-8">Inicia una conversación hoy</h3>
                <div className="grid grid-cols-1 gap-4 w-full max-w-xs">
                    <button className="bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-lg font-headline-sm text-headline-sm transition-all flex items-center justify-center gap-2 active:scale-95">
                        <MdChat />
                        Hablar con Soporte
                    </button>
                    <button className="bg-transparent border border-white/20 hover:bg-white/10 text-white py-4 rounded-lg font-headline-sm text-headline-sm transition-all flex items-center justify-center gap-2 active:scale-95">
                        <MdConfirmationNumber />
                        Abrir un Ticket
                    </button>
                </div>
                <p className="mt-8 text-white/50 font-label-sm text-label-sm uppercase tracking-widest">También puedes escribirnos a support@stocky.com</p>
            </div>
        </div>
    </section>
);

export default HelpContact;
