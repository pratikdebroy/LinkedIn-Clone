import express from 'express'
import isAuth from '../middleware/isAuth.js'
import uploadMulter from '../middleware/multer.js'
import { createPost, getAllPosts } from '../controllers/post.controller.js'

const postRouter=express.Router()
postRouter.post("/createpost",isAuth,uploadMulter.single("image"),createPost)
postRouter.get("/getallpost",isAuth,getAllPosts)
export default postRouter