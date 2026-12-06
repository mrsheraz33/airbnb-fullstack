import jwt from "jsonwebtoken"

const isAuth = async (req,res,next)=>{
    const token = req.cookies?.token
    if(!token){
        return res.status(401).json({message:"Authentication required"})
    }

    try {
        const verifyToken = jwt.verify(token,process.env.JWT_SECRET)
        if(typeof verifyToken !== "object" || !verifyToken.userId){
             return res.status(401).json({message:"Invalid authentication token"})
        }
        req.userId = verifyToken.userId
        next()
    } catch (error) {
       if(error instanceof jwt.JsonWebTokenError){
           return res.status(401).json({message:"Invalid authentication token"})
       }
       return res.status(500).json({message:`Token Error : ${error}`})
    }
}

export default isAuth