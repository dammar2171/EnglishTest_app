import { UserModel } from "../models/user.model"

const getProfile = async(userId:string)=>{
  const user = await UserModel.findById(userId);
  return user;
}

export default {getProfile}