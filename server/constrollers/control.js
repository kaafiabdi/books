import userModel from "../models/model.js";
import bcrypt from "bcryptjs"
import JWT from "jsonwebtoken"


const REGISTER = async(req,res)=>{
    try{
        const {username,email,password} = req.body

        if(!username || !email || !password){
            return res.status(400).json({
                message:"fill all gabs"
            })
        }

   
     const baadhe = await userModel.findOne({email})
       if(baadhe){
            return res.status(400).json({
                message:"this user already exist"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        const newUser = await userModel.create({username,email,password:hashPassword})

        const token = await JWT.sign({id:newUser._id, email}, process.env.SECRET_KEY, {expiresIn:"15d"})

        res.status(200).json({
            success:true,
            token,
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        })




    }catch(err){
        console.log(err);
        
    }
}




const LOGIN = async(req,res)=>{
    try{
        const{email,password} = req.body
         if(!email || !password){
            return res.status(400).json({
                message:"fill all gabs"
            })
        }

        const baadhe = await userModel.findOne({email})
          if(!baadhe){
            return res.status(400).json({
                message:"this user is  not exist"
            })
        }

        const hubiyePassword = await bcrypt.compare(password, baadhe.password)
          if(!hubiyePassword){
            return res.status(400).json({
                message:"password is wrong"
            })
        }

        const token = await JWT.sign({id:baadhe._id, email}, process.env.SECRET_KEY, {expiresIn:"15d"})
        
        res.status(200).json({
                success:true,
                token,
                user:{
                    id: baadhe._id,
                    email: baadhe.email,
                    username: baadhe.username
                }
            })

    }catch(err){
        console.log(err);
    }
}

export default{REGISTER, LOGIN}
