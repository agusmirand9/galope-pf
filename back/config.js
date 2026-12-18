import "dotenv/config"
import dns from "node:dns"

// uso DNS públicos porque en algunas redes de Windows falla la búsqueda de la dirección de Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"])

const requeridas = ["MONGO_URI", "DB_NAME", "JWT_SECRET"]
const faltan = requeridas.filter(nombre => !process.env[nombre])

if (faltan.length > 0) {
    console.error(`Faltan variables de entorno en back/.env: ${faltan.join(", ")}`)
    process.exit(1)
}