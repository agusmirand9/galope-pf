import { ChevronDown } from "lucide-react"

export default function SelectField({ label, id, error, options, placeholder, ...selectProps }) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-medium">{label}</label>
            {/* escondo la flecha del navegador y pongo la de lucide para que no quede pegada al borde */}
            <div className="relative">
                <select
                    id={id}
                    aria-invalid={!!error}
                    className="h-12 w-full appearance-none rounded-xl border border-marron/25 bg-transparent pr-10 pl-4 outline-azul focus:outline-2"
                    {...selectProps}
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown
                    size={18}
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
                    aria-hidden="true"
                />
            </div>
            {error && (
                <p className="flex items-center gap-2 text-sm">
                    <i className="size-2 rounded-full bg-estado-rojo" />
                    {error}
                </p>
            )}
        </div>
    )
}