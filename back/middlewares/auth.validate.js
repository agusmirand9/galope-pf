import * as tokenService from "../services/token.service.js"

export function validateToken(req, res, next) {
    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Falta el token de autenticación"})
    }

    const token = header.split(" ") [1]

    try {
        req.user = tokenService.validateToken(token)
        next()
    } catch (error) {
        const message = error.name === "TokenExpiredError"
            ? "La sesión expiró, volvé a iniciar sesión"
            : "Token inválido"
        res.status(401).json({ message })
    }


}

// recibe la lista de roles permitidos y devuelve el middleware, así lo reuso en cualquier ruta
export function validateRoles(roles) {
    return (req, res, next) => {
        if (roles.includes(req.user.rol)) {
            return next()
        }
        // uso 403 y no 401: ya sé quién es por el token, pero no tiene permiso
        res.status(403).json({ message: "No tenés permiso para realizar esta acción" })
    }
}