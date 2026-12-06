import express from "express"
import dotenv from "dotenv"
import dbConnect from "./config/db.js"
import authRouter from "./routers/userRouter.js"
import cookieParser from "cookie-parser"
dotenv.config()
import cors from "cors"
import listingRouter from "./routers/listing.route.js"
import bookingRouter from "./routers/booking.route.js"
import path from "path"

let app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "https://airbnb-clone33.vercel.app",
    credentials:true
}))
app.use("/uploads", express.static(path.join(process.cwd(), "public")))

app.use("/api/user" ,authRouter)
app.use("/api/listing",listingRouter)
app.use("/api/booking", bookingRouter)
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" })
})
app.use((error, req, res, next) => {
    if (res.headersSent) return next(error)
    res.status(error.status || 500).json({ message: error.message || "Internal server error" })
})
const port = process.env.PORT || 3000

dbConnect().then(() => {
    const server = app.listen(port)
    server.on("error", (error) => {
        console.error(`Backend server failed to start: ${error.message}`)
        process.exitCode = 1
    })
}).catch((error) => {
    console.error(`MongoDB connection failed: ${error.message}`)
    process.exitCode = 1
})