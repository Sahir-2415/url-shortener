import AppError from '../utils/AppError.js';
import jwt from 'jsonwebtoken'
export const requireAuth=(req,res,next)=>{
    try{
        const authHeader=req.headers.
        authorization; // gets the complete header
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return next(new AppError("Unauthorized",401));
        }
        const token=authHeader.split(" ")[1]; // [0] contains Bearer and [1] contains actual JWT
        const decoded=jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
        req.user={userId:decoded.userId};
        next();
    }catch(error){
        if(error instanceof jwt.JsonWebTokenError){
            return next(new AppError("Invalid or expired access token",401));
        }
        next(error);
    }   
}