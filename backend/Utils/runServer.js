import mongoose from "mongoose"
import { DB_URI } from "../Const/index.js"

export const runningServer = () => {
    mongoose.connect(DB_URI).then(() => {
        console.log("Database Is Running...");        
    })
    .catch((err) => {
        console.error("Connect Error -->", err.message)
    })
}