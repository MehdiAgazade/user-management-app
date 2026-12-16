import multer from "multer"
import path from "path"

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./public")
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname)
        const randomUserImageName = new Date().getTime()
        cb(null, `${randomUserImageName}${ext}`)
    },
})

export const upload = multer({ storage })
