import multer from "multer"
import path from "path";
import fs from "fs"

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        const uploadDirectory = path.join(process.cwd(), "public")
        fs.mkdirSync(uploadDirectory, { recursive: true })
        cb(null, uploadDirectory)
    },
    filename:(req,file,cb)=>{
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
            return cb(new Error("Only JPEG, PNG, and WebP images are allowed"))
        }
        cb(null, true)
    }
})

export default upload