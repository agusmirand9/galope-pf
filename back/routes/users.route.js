import { Router } from "express"
import * as userController from "../controllers/users.controller.js"
import { validate } from "../middlewares/validate.js"
import { validateToken, validateRoles } from "../middlewares/auth.validate.js"
import { registerSchema, loginSchema, userUpdateSchema } from "../schemas/users.js"

const router = Router()

// públicas: registro y login
router.post("/api/usuarios", validate(registerSchema), userController.saveUser)
router.post("/api/usuarios/login", validate(loginSchema), userController.login)

// backoffice: solo el admin administra usuarios
router.get("/api/usuarios", [validateToken, validateRoles(["admin"])], userController.getUsers)
router.get("/api/usuarios/:id", [validateToken, validateRoles(["admin"])], userController.getUserById)
router.patch("/api/usuarios/:id", [validateToken, validateRoles(["admin"]), validate(userUpdateSchema)], userController.updateUser)
router.delete("/api/usuarios/:id", [validateToken, validateRoles(["admin"])], userController.deleteUser)

export default router