import { z } from "zod"
import { coordsSchema } from "./coords.js"

// Lista cerrada de categorias
export const PLACE_CATEGORIES = ["estacion", "gomeria", "parador", "hospedaje", "otro"]

export const placeSchema = z.object({
    nombre: z.string("El nombre es obligatorio")
        .trim()
        .min(1, "El nombre es obligatorio"),
    categoria: z.enum(PLACE_CATEGORIES, "La categoría no es válida"),
    localidad: z.string("La localidad es obligatoria")
        .trim()
        .min(1, "La localidad es obligatoria"),
    ruta: z.string("La ruta debe ser un texto").optional(),
    descripcion: z.string("La descripción debe ser un texto")
        .max(200, "La descripción no puede superar los 200 caracteres")
        .optional(),
    // Reuso coordsSchema para que lat y lng se validen igual que en viajes y avisos
    ubicacion: coordsSchema
})