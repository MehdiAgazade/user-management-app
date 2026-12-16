import { Router } from "express"
import { createNewUsers, deleteUsers, editUsers, getAllUsers, getUserById } from "../Services/usersServices.js"
import { upload } from "../Middleware/upload.js"

export const usersRouting = Router()

usersRouting.get("/", getAllUsers)

usersRouting.get("/:id", getUserById)

usersRouting.post("/", upload.single("userProfileImage"), createNewUsers)

usersRouting.patch("/:id", editUsers)

usersRouting.delete("/:id", deleteUsers)
