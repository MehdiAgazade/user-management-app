import multer from "multer"

// Vercel-də diskə yazmaq olmur, ona görə şəkil yaddaşda saxlanılır
export const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
})
