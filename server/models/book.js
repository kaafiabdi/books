import mongoose, { Types } from "mongoose";


const book = mongoose.Schema({
    caption:{
        type:String,
        required:true
    },
     title:{
          type:String,
        required:true
    },
     rating:{
        type:String,
        required:true
    },
     image:{
        type:String,
        required:true
    },
    
     user:{
        type:mongoose.Schema.ObjectId,
        ref:"user",
        required:true
    },
    
   
    
    
},
{
        timestamps:true
    },
)
const bookModel = mongoose.model("books", book)

export default bookModel