import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authrouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
import userRouter from './routes/user.routes.js'
import postRouter from "./routes/post.routes.js";
import connectionRouter from "./routes/connection.routes.js";
import http from 'http'
import { Server } from "socket.io";
const app=express();
const server=http.createServer(app)
export const io=new Server(server,{
    cors:({
    origin:"http://localhost:5173",
    credentials:true
})
})
dotenv.config();
const port=process.env.PORT || 5000
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json());
app.use(cookieParser())
app.use("/api/auth",authrouter)
app.use("/api/user",userRouter)
app.use("/api/post",postRouter)
app.use("/api/connection",connectionRouter)

io.on("connection", (socket) => {
  console.log("user connected", socket.id);

  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
  });
});

server.listen(port,async ()=>{
   await connectDB();
    console.log(`server is running on port ${port}`);
})
