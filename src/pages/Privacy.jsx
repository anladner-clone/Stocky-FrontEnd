import NavBar from "@components/NavBar";
import Footer from "@components/Footer";
import { MdDataset, MdManageAccounts, MdSecurity, MdGavel } from "react-icons/md";

const PrivacySection = ({ title, icon, children }) => (
    <section className="bg-surface-container-lowest rounded-xl border border-outline-variant p-8 shadow-[0_4px_20px_rgba(15,23,42,0.05)]">
        <div className="flex items-center gap-4 mb-4">
            <span className="text-secondary">{icon}</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
        </div>
        <div className="font-body-md text-body-md text-on-surface-variant space-y-4">
            {children}
        </div>
    </section>
);

const Privacy = () => {
    return (
        <>
            <NavBar />
            <main className="grow pt-24 pb-12 px-6 max-w-4xl mx-auto w-full min-h-screen">
                <header className="mb-12">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                        Políticas de Privacidad
                    </h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                        Última actualización: 10 de Mayo de 2026
                    </p>
                </header>
                <div className="space-y-6">
                    <PrivacySection title="1. Recolección de Datos" icon={<MdDataset size={28} />}>
                        <p>En Stocky, recopilamos información para proporcionar mejores servicios a todos nuestros usuarios. La información que recopilamos incluye:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Información que nos proporciona: Como su nombre, dirección de correo electrónico, y detalles de facturación al crear una cuenta.</li>
                            <li>Información de uso: Datos sobre cómo utiliza nuestros servicios, qué páginas visita y las acciones que realiza dentro de la aplicación.</li>
                            <li>Información del dispositivo: Recopilamos información sobre el dispositivo que utiliza, como el modelo de hardware, sistema operativo, y tipo de navegador.</li>
                        </ul>
                    </PrivacySection>

                    <PrivacySection title="2. Uso de la Información" icon={<MdManageAccounts size={28} />}>
                        <p>Utilizamos la información que recopilamos para diversos fines, entre los que se incluyen:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Proporcionar, mantener y mejorar nuestros servicios.</li>
                            <li>Desarrollar nuevos servicios y funcionalidades.</li>
                            <li>Entender y analizar cómo utiliza nuestros servicios para personalizar su experiencia.</li>
                            <li>Comunicarnos con usted, ya sea directamente o a través de uno de nuestros socios, para servicio al cliente, para proporcionarle actualizaciones y otra información relacionada con el servicio.</li>
                        </ul>
                    </PrivacySection>

                    <PrivacySection title="3. Seguridad de los Datos" icon={<MdSecurity size={28} />}>
                        <p>La seguridad de sus datos es importante para nosotros. Implementamos medidas de seguridad técnicas, administrativas y físicas diseñadas para proteger su información contra acceso no autorizado, alteración, divulgación o destrucción.</p>
                        <p>Sin embargo, tenga en cuenta que ningún método de transmisión a través de Internet o método de almacenamiento electrónico es 100% seguro. Por lo tanto, aunque nos esforzamos por utilizar medios comercialmente aceptables para proteger su información personal, no podemos garantizar su seguridad absoluta.</p>
                    </PrivacySection>

                    <PrivacySection title="4. Derechos del Usuario" icon={<MdGavel size={28} />}>
                        <p>Dependiendo de su ubicación, puede tener ciertos derechos con respecto a su información personal. Estos pueden incluir el derecho a:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Acceder a la información personal que tenemos sobre usted.</li>
                            <li>Solicitar la corrección de cualquier información inexacta o incompleta.</li>
                            <li>Solicitar la eliminación de su información personal.</li>
                            <li>Oponerse o restringir el procesamiento de su información personal.</li>
                            <li>Solicitar la portabilidad de sus datos.</li>
                        </ul>
                        <p>Para ejercer estos derechos, comuníquese con nuestro equipo de soporte utilizando la información de contacto proporcionada al final de esta política.</p>
                    </PrivacySection>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Privacy;
