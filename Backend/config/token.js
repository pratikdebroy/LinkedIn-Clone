import jwt from "jsonwebtoken"

const generateToken= (userId)=>{
    try{
        const token =jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"})
        return token;
    }
    catch(error){
        return res.status(500).json({message:"token generation failed"})
    }
}
export default generateToken;