import express from 'express'
import isAuth from '../middleware/isAuth.js'
import { getCurrentUser, updateUser } from '../controllers/user.controller.js'
import uploadMulter from '../middleware/multer.js'
const userRouter=express.Router()
userRouter.get("/current",isAuth,getCurrentUser)
userRouter.put("/updateuser",isAuth,uploadMulter.fields([
    {name:"profileImage",maxCount:1},
    {name:"coverImage",maxCount:1}
]),updateUser)
export default userRouter