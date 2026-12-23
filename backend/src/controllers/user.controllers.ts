import { Request,Response } from "express";
import { asyncHandler } from "../utils/asynHandler";
import userServices from "../services/user.services";
import { sendResponse } from "../utils/sendResponse";

const getProfile = asyncHandler(async(req:Request,res:Response)=>{
  if (!req.user) {
    sendResponse(res,401,"Unauthorized");
    return;
  }
  const data = await userServices.getProfile(req.user.userId);
  sendResponse(res,200,"Profile get successfully",data);
})

export default {getProfile};