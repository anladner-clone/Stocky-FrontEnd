import { MdLogin } from "react-icons/md";

const Form = ({ handleLogin }) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        handleLogin(e);
    }

    return (
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="username">Nombre
                    de usuario</label>
                <input
                    className="w-full h-11 px-4 border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary rounded-lg font-body-md text-body-md transition-all outline-none"
                    id="username" name="username" placeholder="NicoLadner" type="text" required />
            </div>
            <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                    <label className="font-label-md text-label-md text-on-surface-variant"
                        htmlFor="password">Contraseña</label>
                </div>
                <input
                    className="w-full h-11 px-4 border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary rounded-lg font-body-md text-body-md transition-all outline-none"
                    id="password" name="password" placeholder="••••••••" type="password" required />
            </div>
            <div className="flex items-center justify-start">
                <a className="font-label-md text-label-md text-secondary hover:underline transition-all"
                    href="/forgot-password">¿Olvido su contraseña?</a>
            </div>
            <button
                className="group w-full h-12 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg font-headline-sm text-[16px] font-bold shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
                type="submit">
                Iniciar Sesión
                <MdLogin className="group-hover:translate-x-1 transition-all duration-200" size={24} />
            </button>
        </form>
    )
}

export default Form