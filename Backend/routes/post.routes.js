import express from 'express'
import isAuth from '../middleware/isAuth.js'
import uploadMulter from '../middleware/multer.js'
import { commentPost, createPost, getAllPosts, likePost } from '../controllers/post.controller.js'

const postRouter=express.Router()
postRouter.post("/createpost",isAuth,uploadMulter.single("image"),createPost)
postRouter.get("/getallpost",isAuth,getAllPosts)
postRouter.put("/likepost/:id",isAuth,likePost)
postRouter.post("/commentpost/:id",isAuth,commentPost)
export default postRouter