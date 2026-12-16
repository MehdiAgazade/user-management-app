import { model, Schema } from "mongoose";

const usersShema = new Schema({
    userName: String,
    userFullName: String,
    userProfileImage: String,
}, {versionKey: false})

export const usersModel = model("users", usersShema)