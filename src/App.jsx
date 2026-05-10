import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Docs from "./pages/Docs";
import HelpCenter from "./pages/HelpCenter";
import ProtectedRoute from "@components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import ScrollToTop from "./components/ScrollToTop";

const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <>
                <ScrollToTop />
                <Home />
            </>
        ),
    },
    {
        path: "/login",
        element: (
            <>
                <ScrollToTop />
                <Login />
            </>
        ),
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: "/dashboard",
                element: (
                    <>
                        <ScrollToTop />
                        <Dashboard />
                    </>
                ),
            },
        ],
    },
    {
        path: "/contact",
        element: (
            <>
                <ScrollToTop />
                <Contact />
            </>
        ),
    },
    {
        path: "/terms",
        element: (
            <>
                <ScrollToTop />
                <Terms />
            </>
        ),
    },
    {
        path: "/privacy",
        element: (
            <>
                <ScrollToTop />
                <Privacy />
            </>
        ),
    },
    {
        path: "/docs/:section?",
        element: (
            <>
                <ScrollToTop />
                <Docs />
            </>
        ),
    },
    {
        path: "/help",
        element: (
            <>
                <ScrollToTop />
                <HelpCenter />
            </>
        ),
    },
    {
        path: "*",
        element: <Navigate to="/" replace />,
    },
]);

function App() {
    return (
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    );
}
export default App;
