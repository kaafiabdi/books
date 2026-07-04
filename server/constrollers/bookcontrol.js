import cloudinary from "../lib/cloudinary.js";
import bookModel from "../models/book.js";


const bookRegister = async(req,res)=>{
    try{
        const {caption,title,rating,image} = req.body

         if(!caption || !title || !rating || !image){
            return res.status(400).json({
                message:"fill space"
            })}

        const imageXareeye = await cloudinary.uploader.upload(image)
        const imageuri = imageXareeye.secure_url



        const userId = req.user?.id || req.user?._id
        const newUser = await bookModel.create({caption, title, rating, image:imageuri, user:userId },)

        res.status(200).json({
            newUser
        })

    }catch(err){
        console.log(err)
        const message = err.message || "Upload error"
        return res.status(400).json({ message })
    }
}

const getAll = async(req,res)=>{

    try{

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 5

        const skip = (page - 1) * limit

        const [books, totalbook] = await Promise.all([
            bookModel.find()
                .sort({createdAt:-1})
             
                .populate("user", "username profileimage"),
            bookModel.countDocuments()
        ])

        res.send({
            totalBooks: totalbook,
            currentPage: page,
            totalPages: Math.ceil(totalbook / limit),
            books,
            
        })

    }catch(err){
        console.log(err)
        res.status(500).json({ message: "Server error" })
    }

}

const bookDelete = async(req,res)=>{
    const book = await bookModel.findById(req.params.id)

    if(!book){
        return res.status(400).json({
            message: "book doesn't exist"
        })
    }

    if(book.user.toString() !== req.user.id){
        return res.status(400).json({
            message: "wrong author"
        })
    }

    if(book.image ){
        await cloudinary.uploader.destroy(book.image.split('/').pop().split('.')[0])
    }
    await book.deleteOne()
    res.status(200).json({ message: "book deleted" })
}

export default{
    bookRegister,
    getAll,
    bookDelete
}