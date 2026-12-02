import mongoose from "mongoose";

const dbConnect = async ()=>{
try {
    await mongoose.connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 10000 })
} catch (error) {
    throw error
}
}


export default dbConnect



