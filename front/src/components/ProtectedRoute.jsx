import { Navigate, Outlet } from "react-router"
import { useSession } from "../context/session.context.js"

// roles es opcional: sin roles alcanza con estar logueada, con roles además se chequea el rol
export default function ProtectedRoute({ roles }) {
    const { usuario } = useSession()

    if (!usuario) return <Navigate to="/login" replace />

    // si no tiene el rol la mando a /viajes; el permiso real lo controla el back con el 403
    if (roles && !roles.includes(usuario.rol)) {
        return <Navigate to="/viajes" replace />
    }

    return <Outlet />
}