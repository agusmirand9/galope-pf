import { useLayoutEffect, useRef } from "react"
import Button from "./Button.jsx"
import Eyebrow from "./Eyebrow.jsx"

export default function ConfirmDialog({
    abierto,
    eyebrow,
    titulo,
    children,
    textoConfirmar = "Confirmar",
    procesando = false,
    onConfirmar,
    onCancelar,
}) {
    const dialogRef = useRef(null)

    // el <dialog> se abre con showModal() y no con una prop; uso useLayoutEffect para que se cierre antes de pintar y no se vea vacío
    useLayoutEffect(() => {
        const dialog = dialogRef.current
        if (abierto && !dialog.open) dialog.showModal()
        if (!abierto && dialog.open) dialog.close()
    }, [abierto])

    function cerrarConEsc(e) {
        // freno el cierre automático para que lo decida el estado de la pantalla
        e.preventDefault()
        if (!procesando) onCancelar()
    }

    return (
        <dialog
            ref={dialogRef}
            onCancel={cerrarConEsc}
            className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-xl bg-celeste-claro p-6 text-marron backdrop:bg-marron/40"
        >
            <div className="space-y-3">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <h2 className="text-2xl font-medium">{titulo}</h2>
                <div className="text-sm text-marron/75">{children}</div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
                <Button variant="secondary" onClick={onCancelar} disabled={procesando}>
                    Cancelar
                </Button>
                <Button onClick={onConfirmar} disabled={procesando}>
                    {procesando ? "Procesando..." : textoConfirmar}
                </Button>
            </div>
        </dialog>
    )
}