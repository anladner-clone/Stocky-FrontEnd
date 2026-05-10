const Main = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-outline-variant rounded-xl p-8 card-shadow">
                    <h2 className="font-headline-md text-headline-md mb-4">Envíanos un mensaje</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <label className="font-label-md text-label-md uppercase text-on-surface-variant">Nombre completo</label>
                                <input className="w-full border border-outline-variant rounded-lg p-3 focus:ring-0 focus:border-secondary transition-all outline-none" placeholder="Ej. Ariel Ladner" type="text" />
                            </div>
                            <div className="space-y-4">
                                <label className="font-label-md text-label-md uppercase text-on-surface-variant">Correo electrónico de empresa</label>
                                <input className="w-full border border-outline-variant rounded-lg p-3 focus:ring-0 focus:border-secondary transition-all outline-none" placeholder="nombre@empresa.com" type="email" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="font-label-md text-label-md uppercase text-on-surface-variant">Asunto</label>
                            <select className="w-full border border-outline-variant rounded-lg p-3 focus:ring-0 focus:border-secondary transition-all outline-none bg-white">
                                <option>Ventas</option>
                                <option>Soporte</option>
                                <option>Alianzas</option>
                                <option>Otro</option>
                            </select>
                        </div>
                        <div className="space-y-4">
                            <label className="font-label-md text-label-md uppercase text-on-surface-variant">Mensaje</label>
                            <textarea className="w-full border border-outline-variant rounded-lg p-3 focus:ring-0 focus:border-secondary transition-all outline-none resize-none" placeholder="¿En qué podemos ayudarte?" rows="5"></textarea>
                        </div>
                        <button className="w-full md:w-auto bg-[#F97316] text-white px-10 py-3 rounded-lg font-headline-sm text-label-md flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all" type="submit">
                            Enviar Mensaje
                            <span className="material-symbols-outlined text-sm" data-icon="send">send</span>
                        </button>
                    </form>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="bg-secondary-container/10 border border-secondary-container/30 rounded-xl p-4 flex items-start gap-4">
                        <div className="bg-secondary p-2 rounded-lg flex aling-center justify-center">
                            <span className="material-symbols-outlined text-white" data-icon="sell">sell</span>
                        </div>
                        <div>
                            <h3 className="font-headline-sm text-headline-sm text-on-secondary-container">Ventas</h3>
                            <p className="font-body-md text-body-md text-on-secondary-container/80 mt-1">ventas@stocky.com</p>
                            <p className="font-label-sm text-label-sm uppercase mt-2 text-on-secondary-container/60">Lunes a Viernes: 9:00 - 18:00</p>
                        </div>
                    </div>
                    <div className="bg-white border border-outline-variant rounded-xl p-4 flex items-start gap-4">
                        <div className="bg-slate-100 p-2 rounded-lg flex aling-center justify-center">
                            <span className="material-symbols-outlined text-slate-600" data-icon="support_agent">support_agent</span>
                        </div>
                        <div>
                            <h3 className="font-headline-sm text-headline-sm">Soporte Técnico</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant mt-1">¿Necesitas ayuda técnica con tu cuenta?</p>
                            <a className="mt-md text-secondary font-label-md hover:underline flex items-center gap-1" href="#">
                                Ir al Centro de Ayuda
                                <span className="material-symbols-outlined text-sm" data-icon="open_in_new">open_in_new</span>
                            </a>
                        </div>
                    </div>
                    <div className="bg-white border border-outline-variant rounded-xl p-4 flex items-start gap-4 grow">
                        <div className="bg-slate-100 p-2 rounded-lg flex aling-center justify-center">
                            <span className="material-symbols-outlined text-slate-600" data-icon="location_on">location_on</span>
                        </div>
                        <div className="w-full flex flex-col gap-2">
                            <h3 className="font-headline-sm text-headline-sm">Nuestras Oficinas</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                                Paseo de la Reforma 250, Torre N, Piso 12<br />
                                Ciudad de México, CP 06600
                            </p>
                            <div className="mt-md w-full h-32 bg-slate-200 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                                <img className="w-full h-full object-cover" data-alt="high-end minimalist office building facade in a modern business district with reflective glass windows and clean architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_NPKGEJM9d_DBCNz2c04x2U7n_3fMjfLVXYh_-_FBBB3cjcLJ1qQoTZKnsQVUeDfuSwP8P-mu33bj_KKfD1Gy8MhR4Aoq5Ti3Rk56mZYXQ56-gYUhbjNSKhDKAs-ZL8mFGVotRWQzJItfI_OyRMVzvnUVygFUAULgHAT-vZOxlzBkgJX54-FHTsDiz37NkGvQfOydaCf-OWrJYlZmYolp1_gU7GXjy7UvfNXaSUuBhrlXHDuVNuT6-4jgPLwebsbEWcGb4axeZFE6" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Main