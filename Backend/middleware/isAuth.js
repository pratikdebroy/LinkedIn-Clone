import jwt from 'jsonwebtoken'
const isAuth=(req,res,next)=>{
    try {
      const {token}=req.cookies
      if(!token){
        return res.status(400).json({message:"Not a valid user"})
      }
      const verifyToken=jwt.verify(token,process.env.JWT_SECRET)
      if(!verifyToken){
        return res.status(400).json({message:"Invalid token"})
      }
      req.userId=verifyToken.userId
      next()
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export default isAuth