import userModel from "../models/user.js";
import { hashPassword,comparePassword } from "../utils/password.js";
import AppError from "../utils/AppError.js";
import generateTokens from "../utils/generateTokens.js";
import jwt from 'jsonwebtoken'
export const signup=async(req,res,next)=>{
    try{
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
    }catch(error){
        if(error.code===11000){
            return next(
                new AppError('An account with this email already exists',409)
                        // next passes the error handling middleware
            );
        }
        next(error);
        // unexpected error caught by catch block is passed to the error handler
    }
    
}

export const login= async (req,res,next)=>{
    try{
        const {email,password}=req.body;
        const user= await userModel.findOne({
            email:email
        })
        if(!user){
            return next(new AppError("Invalid email or password",401))
        }
        const isMatch=await comparePassword(
            password,
            user.passwordHash
        )
        if(!isMatch){
            return next(new AppError("Invalid email or password",401))
        }
        const {accessToken,refreshToken}=generateTokens(user._id);

        // we will set the refresh token in the httpOnly cookie and we will send the access token to the frontend so that frontend sends it with protected API requests
        res.cookie('refreshToken',refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            // in development secure = false so cookies can work over local HTTP , when production , secure is true so cookies are only sent over HTTPS
            sameSite:'lax',
            maxAge:7*24*60*60*1000
        })
        return res.status(200).json({
            message:"Login successful",
            accessToken,
            user:{
                id:user._id,
                email:user.email
            }
        })
    }catch(error){
        next(error);
        //pass the unexpected error to the central error handler
    }
    
}

export const refresh=async(req,res,next)=>{
    try{
        const refToken=req.cookies.refreshToken;
        if(!refToken){
            return next(new AppError("Unauthorized",401))
        }
        const decoded=jwt.verify(refToken,process.env.REFRESH_TOKEN_SECRET);
        // jwt.verify gave us the decoded payload
        const userId=decoded.userId;
        const user=await userModel.findById(userId)
        if(!user){
            return next(new AppError("Invalid refresh Token",401));
        }
        const accessToken=jwt.sign(
            {userId},
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn:process.env.ACCESS_TOKEN_EXPIRY}
        )
        // we could have used the generateToken function but it returns refreshToken as well and that we dont need so we used same jwt.sign function used in the generateToken function here
        return res.status(200).json({
            message:"Refresh successful",
            accessToken
        })
    }catch(error){
        if(error instanceof jwt.JsonWebTokenError){
            return next(new AppError("Invalid or expired refresh token",401))
        }
        next(error);
    }
    

}

export const logout=async(req,res,next)=>{
    // at logout we are clearing the refresh token cookie
    try{
        // res.clearCookie("name of the cookie to be deleted",options)
        res.clearCookie("refreshToken",{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:"lax"
        });
        return res.status(200).json({
            message:"Logged out successfully"
        })
    }catch(error){
        next(error);
    }
}