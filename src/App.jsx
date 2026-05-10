import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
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
