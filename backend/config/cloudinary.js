import { v2 as cloudinary } from 'cloudinary';
import fs from "fs"
import path from "path"
import dotenv from "dotenv"
dotenv.config()

const cloudinaryConfigured = [
    process.env.CLOUDINARY_CLOUD_NAME,
    process.env.CLOUDINARY_API_KEY,
    process.env.CLOUDINARY_API_SECRET
].every(Boolean)

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadOncloudinary = async (filePath, serverUrl)=>{
    try {
        if(!filePath) return null
        if (!cloudinaryConfigured) {
            return `${serverUrl}/uploads/${encodeURIComponent(path.basename(filePath))}`
        }
        const result = await cloudinary.uploader.upload(filePath)
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath)

        return result.secure_url
    } catch (error) {
          if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath)
          throw error
    }
}


export default uploadOncloudinary