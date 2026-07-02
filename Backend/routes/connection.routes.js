import express from "express"
import { acceptConnection, getConnectionRequests, getConnectionStatus, getUserConnections, rejectConnection, removeConnection, sendConnection } from "../controllers/connection.controller.js";
import isAuth from "../middleware/isAuth.js";
const connectionRouter=express.Router();
connectionRouter.get("/sendconnection/:id",isAuth,sendConnection)
connectionRouter.get("/acceptconnection/:connectionId",isAuth,acceptConnection)
connectionRouter.get("/reject/:connectionId",isAuth,rejectConnection)
connectionRouter.get("/getstatus/:userId",isAuth,getConnectionStatus)
connectionRouter.get("/remove/:userId",isAuth,removeConnection)
connectionRouter.get("/requests",isAuth,getConnectionRequests)
connectionRouter.get("/myconnections",isAuth,getUserConnections)

export default connectionRouter