import uploadOnCloudinary from "../config/cloudinary.js"
import Post from "../models/post.js"

export const createPost=async (req,res)=>{
    try {
        const {description}=req.body
        let newPost=""
        if(req.file){
            let image=await uploadOnCloudinary(req.file.path)
             newPost=await Post.create({
                author:req.userId,
                description,
                image
            })
        }
        else{
          newPost=await Post.create({
                author:req.userid,
                description
            })
        }
        return res.status(200).json(newPost)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export const getAllPosts=async (req,res)=>{
    try {
        const post=await Post.find().populate("author","firstName lastName profileImage headline")
        return res.status(200).json(post)
    } catch (error) {
         return res.status(500).json({message:"Internal Server Error"})
    }
}
