import { Outlet, useLocation, useNavigate } from "react-router"
import Eyebrow from "../../components/Eyebrow.jsx"
import Tabs from "../../components/Tabs.jsx"

const TABS = [
    { id: "usuarios", label: "Usuarios" },
    { id: "lugares", label: "Lugares" },
]

export default function AdminLayout() {
    const { pathname } = useLocation()
    const navigate = useNavigate()

    // la pestaña activa sale de la URL, así al recargar sigue marcada la correcta
    const activa = pathname.startsWith("/admin/lugares") ? "lugares" : "usuarios"

    return (
        <div className="mx-auto max-w-5xl space-y-8 p-5">
            <div className="space-y-3">
                <Eyebrow>Administración</Eyebrow>
                <h1 className="text-3xl font-medium">Panel de admin</h1>
            </div>

            <Tabs tabs={TABS} active={activa} onChange={id => navigate(`/admin/${id}`)} />

            <Outlet />
        </div>
    )
}