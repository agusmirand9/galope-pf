import { useEffect, useState } from "react"
import { ChevronDown, Trash2 } from "lucide-react"
import { toast } from "react-toastify"
import * as userService from "../../services/users.service.js"
import { useSession } from "../../context/session.context.js"
import Button from "../../components/Button.jsx"
import ConfirmDialog from "../../components/ConfirmDialog.jsx"
import Loading from "../../components/Loading.jsx"
import ErrorMessage from "../../components/ErrorMessage.jsx"

const ROLES = [
    { value: "user", label: "Usuario" },
    { value: "admin", label: "Admin" },
]

export default function Usuarios() {
    const { usuario: yo } = useSession()
    const [usuarios, setUsuarios] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)
    // guardo a quién quiero dar de baja: si hay alguien, el aviso está abierto
    const [aDarDeBaja, setADarDeBaja] = useState(null)
    const [procesando, setProcesando] = useState(false)

    useEffect(() => {
        let cancelado = false

        userService.getUsers()
            .then(lista => {
                if (!cancelado) {
                    setUsuarios(lista)
                    setError(null)
                }
            })
            .catch(e => {
                if (!cancelado) setError(e.message)
            })
            .finally(() => {
                if (!cancelado) setCargando(false)
            })
        return () => { cancelado = true }
    }, [intento])

    function reintentar() {
        setCargando(true)
        setIntento(n => n + 1)
    }

    async function cambiarRol(usuario, rol) {
        try {
            const actualizado = await userService.updateUser(usuario._id, { rol })
            // reemplazo solo ese usuario en la lista, así no vuelvo a pedir todos al back
            setUsuarios(lista => lista.map(u => u._id === usuario._id ? actualizado : u))
            toast.success("Rol actualizado")
        } catch (e) {
            toast.error(e.message)
        }
    }

    async function confirmarBaja() {
        setProcesando(true)
        try {
            await userService.deleteUser(aDarDeBaja._id)
            setUsuarios(lista => lista.filter(u => u._id !== aDarDeBaja._id))
            toast.success("Usuario dado de baja")
            setADarDeBaja(null)
        } catch (e) {
            toast.error(e.message)
        } finally {
            setProcesando(false)
        }
    }

    if (cargando) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={reintentar} />
    if (usuarios.length === 0) return <p className="py-10 text-marron/70">Todavía no hay usuarios.</p>

    return (
        <>
            <ul className="divide-y divide-marron/15 rounded-xl border border-marron/15 bg-white/60">
                {usuarios.map(usuario => {
                    // con mi propia cuenta no muestro acciones: el back igual me frena si lo intento
                    const soyYo = usuario._id === yo._id

                    return (
                        <li
                            key={usuario._id}
                            className="grid gap-3 p-5 md:grid-cols-[1.2fr_1.3fr_9rem_auto] md:items-center"
                        >
                            <div>
                                <p className="font-medium">
                                    {usuario.nombre}
                                    {soyYo && (
                                        <span className="ml-2 rounded-lg bg-celeste px-2 py-0.5 text-xs text-azul">Vos</span>
                                    )}
                                </p>
                                <p className="text-sm text-marron/70">@{usuario.username}</p>
                            </div>

                            <p className="text-sm break-all text-marron/80">{usuario.email}</p>

                            {/* escondo la flecha del navegador y pongo la de lucide para poder darle aire */}
                            <div className="relative">
                                <select
                                    aria-label={`Rol de ${usuario.nombre}`}
                                    value={usuario.rol ?? "user"}
                                    onChange={e => cambiarRol(usuario, e.target.value)}
                                    disabled={soyYo}
                                    className="h-12 w-full appearance-none rounded-xl border border-marron/25 bg-transparent pr-10 pl-4 outline-azul focus:outline-2 disabled:opacity-50"
                                >
                                    {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                                </select>
                                <ChevronDown
                                    size={18}
                                    className={`pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 ${soyYo ? "opacity-50" : ""}`}
                                    aria-hidden="true"
                                />
                            </div>

                            {soyYo ? <span className="hidden md:block" /> : (
                                <Button
                                    variant="secondary"
                                    className="whitespace-nowrap"
                                    onClick={() => setADarDeBaja(usuario)}
                                >
                                    <Trash2 size={18} className="mr-2" aria-hidden="true" /> Dar de baja
                                </Button>
                            )}
                        </li>
                    )
                })}
            </ul>

            <ConfirmDialog
                abierto={aDarDeBaja !== null}
                eyebrow="Dar de baja"
                titulo={`¿Querés dar de baja a ${aDarDeBaja?.nombre}?`}
                textoConfirmar="Dar de baja"
                procesando={procesando}
                onConfirmar={confirmarBaja}
                onCancelar={() => setADarDeBaja(null)}
            >
                {aDarDeBaja?.nombre} no va a poder iniciar sesión ni volver a registrarse con el mismo email.
                Sus viajes y avisos quedan guardados.
            </ConfirmDialog>
        </>
    )
}