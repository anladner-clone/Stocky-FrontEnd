import Form from "@components/login/Form";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate])

    const handleLogin = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const username = formData.get("username");
        const password = formData.get("password");

        try {
            const loginPromise = axiosInstance.post("api/login/", {
                username: username,
                password: password
            });

            toast.promise(loginPromise, {
                loading: 'Iniciando Sesión...',
                success: '¡Inicio Exitoso!',
                error: 'Error al iniciar sesión',
            }, {
                toasterId: "login",
            });

            const response = await loginPromise;
            const token = response.data.token;

            if (token) {
                login(token);
                setTimeout(() => {
                    navigate('/dashboard');
                }, 1000);
            } else {
                console.log("No se recibió un token en la respuesta", response.data);
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error.response?.data || error.message);
        }
    };

    return (
        <main className="flex items-center justify-center px-6 pt-24 pb-16 min-h-screen">
            <div className="w-full max-w-md">
                <div className="login-card bg-surface-container-lowest p-8 rounded-xl flex flex-col gap-6">
                    <div className="space-y-2">
                        <h1 className="font-headline-md text-headline-md text-on-background">
                            Iniciar Sesión
                        </h1>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                            Accede a tu panel de gestión de stock
                        </p>
                    </div>
                    <Form handleLogin={handleLogin} />
                    <div className="flex flex-col items-center gap-4">
                        <Link className="mt-4" to="/">
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Volver al
                                <span className="text-secondary font-semibold"> Inicio</span>
                            </p>
                        </Link>
                    </div>
                </div>
            </div>
            <Toaster position="top-center" toasterId="login" toastOptions={{
                success: {
                    duration: 600,
                },
                error: {
                    duration: 1000,
                }
            }} />
        </main>
    )
}

export default Login