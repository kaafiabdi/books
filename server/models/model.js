import mongoose from "mongoose";

const usermodel = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
     password:{
        type:String,
        required:true, 
    },
    profileimage:{
        type:String,
    }
},{timestamps:true})

const userModel =  mongoose.model("user", usermodel)
export default userModel