import User from "../models/user.js"
import bcrypt from "bcryptjs"
import generateToken from "../config/token.js"
export const signup=async (req,res)=>{
    try{
        const {firstName,lastName,userName,email,password}=req.body
        let existemail=await User.findOne({email}).select("-password")
        if(existemail){
            return res.status(400).json({message:"Email already exists"})
        }
        let existusername=await User.findOne({userName}).select("-password")
        if(existusername){
            return res.status(400).json({message:"Username already exists"})
        }
        if(password.length<8){
            return res.status(400).json({message:"Password must be of atleast 8 characters"})
        }
        const hassedpassword=await bcrypt.hash(password,10)
        const newUser=await User.create({
            firstName,
            lastName,
            userName,
            email,
            password:hassedpassword
        })
        const token=generateToken(newUser._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:process.env.NODE_DEVELOPMENT==="production"
        })
       return res.status(200).json({
            message:"User created successfully",
            user:newUser
        })
    }catch(error){
        res.status(500).json({message:`Internal Server Error${error}`})
    }
}
export const login=async (req,res)=>{
    try {
        const {email,password}=req.body
        let user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Email doesn't exist"})
        }
        if(password.length<8){
            return res.status(400).json({message:"Password must be of atleast 8 characters"})
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Password incorrect"})
        }
        const token=generateToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:process.env.NODE_DEVELOPMENT==="production"
        })
       return res.status(200).json({
            message:"User successfully logged in",
           user
        })
    } catch (error) {
          res.status(500).json({message:`Internal Server Error${error}`})
    }
}
export const logout=async (req,res)=>{
try {
    res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: false,
});
    return res.status(200).json({message:"logout successful"})
} catch (error) {
     res.status(500).json({message:`Internal Server Error${error}`})
}
}