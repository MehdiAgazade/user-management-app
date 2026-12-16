import { usersModel } from "../Models/userModel.js"

// Get All Users
export const getAllUsers = (req, res) => {
    usersModel.find().then((data) => {
        res.send(data)
    })
    .catch((err) => {
        res.status(500).json({
            success: false,
            message: err.message
        })
    })
}

// Get User By Id
export const getUserById = (req, res) => {
    usersModel.findById(req.params.id).then((data) => {
        res.send(data)
    })
    .catch(() => {
        res.status(404).json({
            success: false,
            message: "User Not Found :("
        })
    })
}

// Create New User
export const createNewUsers = (req, res) => {
    const data = {
        userName: req.body.userName,
        userFullName: req.body.userFullName,
        userProfileImage: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}` : ""
    }

    usersModel.create(data).then(() => {
        res.status(201).json({
            success: true,
            message: "User Created Successfully :)"
        })
    })
    .catch((err) => {
        res.status(400).json({
            success: false,
            message: err.message
        })
    })
}

// Edit User
export const editUsers = (req, res) => {
    usersModel.findByIdAndUpdate(req.params.id, req.body, { new: true }).then((data) => {
        res.status(200).json({
            success: true,
            data: data,
            message: "User Information Changed Successfully :)"
        })
    })
    .catch(() => {
        res.status(404).json({
            success: false,
            message: "User Not Found :("
        })
    })
}

// Delete User
export const deleteUsers = (req, res) => {
    usersModel.findByIdAndDelete(req.params.id).then(() => {
        res.json({
            success: true,
            message: "User Deleted Successfully :)"
        })
    })
    .catch(() => {
        res.status(404).json({
            success: false,
            message: "User Not Found :("
        })
    })
}
