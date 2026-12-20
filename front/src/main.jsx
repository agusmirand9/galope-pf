/* eslint-disable react-refresh/only-export-components */
import { StrictMode, lazy } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, Navigate } from "react-router"
import { RouterProvider } from "react-router/dom"
import "./index.css"
import SessionProvider from "./context/SessionProvider.jsx"
import Layout from "./components/Layout.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import RouteError from "./components/RouteError.jsx"


const Home = lazy(() => import("./pages/Home.jsx"))
const Login = lazy(() => import("./pages/auth/Login.jsx"))
const Register = lazy(() => import("./pages/auth/Register.jsx"))
const MisViajes = lazy(() => import("./pages/viajes/MisViajes.jsx"))
const Avisos = lazy(() => import("./pages/avisos/Avisos.jsx"))
const Perfil = lazy(() => import("./pages/Perfil.jsx"))
const NotFound = lazy(() => import("./pages/NotFound.jsx"))
const NuevoViaje = lazy(() => import("./pages/viajes/NuevoViaje.jsx"))
const DetalleViaje = lazy(() => import("./pages/viajes/DetalleViaje.jsx"))
const EditarViaje = lazy(() => import("./pages/viajes/EditarViaje.jsx"))
const NuevoAviso = lazy(() => import("./pages/avisos/NuevoAviso.jsx"))
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout.jsx"))
const Usuarios = lazy(() => import("./pages/admin/Usuarios.jsx"))
const Lugares = lazy(() => import("./pages/admin/Lugares.jsx"))
const NuevoLugar = lazy(() => import("./pages/admin/NuevoLugar.jsx"))
const EditarLugar = lazy(() => import("./pages/admin/EditarLugar.jsx"))
const LugaresPublicos = lazy(() => import("./pages/lugares/Lugares.jsx"))



const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                errorElement: <RouteError />,
                children: [
                    // publicas
                    { index: true, element: <Home /> },
                    { path: "login", element: <Login /> },
                    { path: "register", element: <Register /> },
                    { path: "lugares", element: <LugaresPublicos /> },

                    // privadas
                    {
                        element: <ProtectedRoute />,
                        children: [
                            { path: "viajes", element: <MisViajes /> },
                            { path: "avisos", element: <Avisos /> },
                            { path: "avisos/nuevo", element: <NuevoAviso /> },
                            { path: "perfil", element: <Perfil /> },
                            { path: "viajes/nuevo", element: <NuevoViaje /> },
                            { path: "viajes/:id", element: <DetalleViaje /> },
                            { path: "viajes/:id/editar", element: <EditarViaje /> },
                        ],
                    },

                    // backoffice: solo entra el admin
                    {
                        element: <ProtectedRoute roles={["admin"]} />,
                        children: [
                            {
                                path: "admin",
                                element: <AdminLayout />,
                                children: [
                                    { index: true, element: <Navigate to="usuarios" replace /> },
                                    { path: "usuarios", element: <Usuarios /> },
                                    { path: "lugares", element: <Lugares /> },
                                    { path: "lugares/nuevo", element: <NuevoLugar /> },
                                    { path: "lugares/:id/editar", element: <EditarLugar /> },
                                ],
                            },
                        ],
                    },

                    { path: "*", element: <NotFound /> },
                ],
            },
        ],
    },
])

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <SessionProvider>
            <RouterProvider router={router} />
        </SessionProvider>
    </StrictMode>
)