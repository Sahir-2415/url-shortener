import userModel from "../models/user.js";
import { hashPassword,comparePassword } from "../utils/password.js";
const signup=async(req,res,next)=>{
    const email=req.body.email;
    const password=req.body.password
    const hashPass=await hashPassword(password);
    const user=await userModel.create({
        email:email,
        passwordHash:hashPass
    })
    return res.status(201).json({
        message:"Account created successfully",
        user:{
            id:user._id,
            email:user.email
        }
    })
}

export default signup