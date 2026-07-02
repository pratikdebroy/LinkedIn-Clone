import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../models/user.js";
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res.status(200).json({
      user,
    });
  } catch (err) {
    return res.status(500).json({message: err.message});
  }
};

export const updateUser=async (req,res)=>{
  try {
    let {firstName,lastName,userName,headline,location,gender}=req.body
    let skills = req.body.skills?JSON.parse(req.body.skills): [];
let education = req.body.education?JSON.parse(req.body.education): [];
let experience = req.body.experience? JSON.parse(req.body.experience):[];
    console.log(req.files)
    let profileImage
    let coverImage
    if(req.files.profileImage){
        profileImage=await uploadOnCloudinary(req.files.profileImage[0].path)
    }
    if(req.files.coverImage){
    coverImage = await uploadOnCloudinary(req.files.coverImage[0].path);
    }
    const user=await User.findByIdAndUpdate(req.userId,{
      firstName,lastName,userName,headline,location,gender,skills,education,experience,profileImage,coverImage
    },{new:true,runValidators: true,}).select("-password")
    return res.status(200).json(user)
  } catch (error) {
    return res.status(500).json({message: error.message});
  }
}