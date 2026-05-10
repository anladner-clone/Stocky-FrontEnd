import NavBar from "@components/NavBar";
import Footer from "@components/Footer";
import { MdGavel, MdOutlineInventory2, MdShield, MdCopyright, MdCancel } from "react-icons/md";

const TermSection = ({ title, icon, children }) => (
    <section className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-[0px_4px_20px_rgba(15,23,42,0.05)]">
        <h2 className="font-headline-md text-headline-md text-on-background mb-4 flex items-center gap-2">
            <span className="text-secondary">{icon}</span>
            {title}
        </h2>
        {children}
    </section>
);

const Terms = () => {
    return (
        <>
            <NavBar />
            <main className="grow py-24 px-8 bg-background min-h-screen">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-12">
                        <h1 className="font-headline-lg text-headline-lg text-on-background mb-4">
                            Términos de Servicio
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant">
                            Última actualización: 10 de Mayo de 2026
                        </p>
                    </div>
                    <div className="space-y-12">
                        <TermSection title="1. Aceptación de los Términos" icon={<MdGavel size={28} />}>
                            <p className="font-body-md text-body-md text-on-surface mb-4">
                                Al acceder y utilizar la plataforma Stocky ("el Servicio"), usted acepta estar
                                sujeto a estos Términos de Servicio, a todas las leyes y regulaciones aplicables, y
                                acepta que es responsable del cumplimiento de las leyes locales aplicables.
                            </p>
                            <p className="font-body-md text-body-md text-on-surface">
                                Si no está de acuerdo con alguno de estos términos, tiene prohibido utilizar o
                                acceder a este sitio. Los materiales contenidos en esta plataforma están protegidos
                                por las leyes de derechos de autor y marcas comerciales aplicables.
                            </p>
                        </TermSection>

                        <TermSection title="2. Uso de la Plataforma" icon={<MdOutlineInventory2 size={28} />}>
                            <p className="font-body-md text-body-md text-on-surface mb-4">
                                Se concede permiso para descargar temporalmente una copia de los materiales
                                (información o software) en la plataforma Stocky para uso personal, no comercial y
                                transitorio únicamente.
                            </p>
                            <ul className="list-disc pl-6 space-y-2 font-body-md text-body-md text-on-surface">
                                <li>Modificar o copiar los materiales.</li>
                                <li>
                                    Usar los materiales para cualquier propósito comercial o para cualquier exhibición
                                    pública.
                                </li>
                                <li>
                                    Intentar descompilar o aplicar ingeniería inversa a cualquier software contenido
                                    en la plataforma Stocky.
                                </li>
                                <li>
                                    Eliminar cualquier derecho de autor u otras anotaciones de propiedad de los
                                    materiales.
                                </li>
                            </ul>
                        </TermSection>

                        <TermSection title="3. Responsabilidades del Usuario" icon={<MdShield size={28} />}>
                            <p className="font-body-md text-body-md text-on-surface mb-4">
                                Usted es responsable de mantener la confidencialidad de su cuenta y contraseña, así
                                como de restringir el acceso a su computadora, y acepta la responsabilidad de todas
                                las actividades que ocurran bajo su cuenta o contraseña.
                            </p>
                            <p className="font-body-md text-body-md text-on-surface">
                                Stocky se reserva el derecho de rechazar el servicio, cancelar cuentas, eliminar o
                                editar contenido, o cancelar pedidos a su entera discreción.
                            </p>
                        </TermSection>

                        <TermSection title="4. Propiedad Intelectual" icon={<MdCopyright size={28} />}>
                            <p className="font-body-md text-body-md text-on-surface">
                                Todo el contenido incluido en esta plataforma, como texto, gráficos, logotipos, íconos
                                de botones, imágenes, clips de audio, descargas digitales, compilaciones de datos y
                                software, es propiedad de Stocky o de sus proveedores de contenido y está protegido por
                                las leyes internacionales de derechos de autor.
                            </p>
                        </TermSection>

                        <TermSection title="5. Terminación de Cuenta" icon={<MdCancel size={28} />}>
                            <p className="font-body-md text-body-md text-on-surface">
                                Podemos cancelar o suspender su acceso a nuestra plataforma inmediatamente, sin previo
                                aviso ni responsabilidad, por cualquier motivo, incluido, entre otros, si usted
                                incumple los Términos de Servicio. Todas las disposiciones de los Términos que por su
                                naturaleza deban sobrevivir a la terminación, sobrevivirán a la terminación.
                            </p>
                        </TermSection>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Terms;
