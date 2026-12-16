import cors from "cors"
import express from "express"
import { runningServer } from "./Utils/runServer.js"
import { usersRouting } from "./Routes/usersRouting.js"
import { SERVER_PORT } from "./Const/index.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/users", usersRouting)

runningServer()

// Lokalda port açılır, Vercel isə app-i export-dan götürür
if (!process.env.VERCEL) {
    app.listen(SERVER_PORT, () => console.log("Server Is Running..."))
}

export default app
