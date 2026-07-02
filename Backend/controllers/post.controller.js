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
                author:req.userId,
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
        .populate("comment.user", "firstName lastName profileImage headline");
        return res.status(200).json(post)
    } catch (error) {
         return res.status(500).json({message:"Internal Server Error"})
    }
}

export const likePost=async(req,res)=>{
     try {
    const postId = req.params.id;
    const userId = req.userId;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const alreadyLiked = post.like.includes(userId);

    if (alreadyLiked) {
      post.like.pull(userId);
    } else {
      post.like.push(userId);
    }

    await post.save();

    return res.status(200).json({
      message: alreadyLiked ? "Post unliked" : "Post liked",
      likes: post.like,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

export const commentPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId; 
    const { content } = req.body;
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }
    post.comment.push({
      user: userId,
      content: content,
    });
    await post.save();
    return res.status(200).json({
      message: "Comment added",
      comments: post.comment,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
