import JWT from "jsonwebtoken"
import userModel from "../models/model.js"

const protectedRoute = async(req,res,next)=>{
    try{
       const authHeader = req.headers.authorization;

       if(!authHeader ){
         return res.status(400).json({message:"no token"})
       }

       const token = authHeader.split(" ")[1]

       const decoded = JWT.verify(token, process.env.SECRET_KEY)

       req.user = decoded
    

       next()

    }catch(err){
        console.log(err);

        return res.status(401).json({message:"invalid token"})
        
    }
}


export default protectedRoute