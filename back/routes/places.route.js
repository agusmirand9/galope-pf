import { Router } from "express"
import * as placeController from "../controllers/places.controller.js"
import { validate } from "../middlewares/validate.js"
import { validateToken, validateRoles } from "../middlewares/auth.validate.js"
import { placeSchema } from "../schemas/places.js"

const router = Router()

// públicas: el FrontOffice las usa sin iniciar sesión
router.get("/api/lugares", placeController.getPlaces)
router.get("/api/lugares/:id", placeController.getPlaceById)

// backoffice: solo el admin crea, edita y elimina
// validateToken va primero porque validateRoles lee req.user.rol
router.post("/api/lugares", [validateToken, validateRoles(["admin"]), validate(placeSchema)], placeController.savePlace)
router.put("/api/lugares/:id", [validateToken, validateRoles(["admin"]), validate(placeSchema)], placeController.updatePlace)
router.delete("/api/lugares/:id", [validateToken, validateRoles(["admin"])], placeController.deletePlace)

export default router
