import cors from "cors"
import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import { runningServer } from "./Utils/runServer.js"
import { usersRouting } from "./Routes/usersRouting.js"
import { SERVER_PORT } from "./Const/index.js"

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(cors())
app.use(express.json())
app.use("/public", express.static(path.join(__dirname, "public")))

app.use("/users", usersRouting)

app.listen(SERVER_PORT, () => {
    console.log("Server Is Running...")
    runningServer()
})

export default app