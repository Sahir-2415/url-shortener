import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
export const optionalAuth=(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader){
            // if authHeader is missing means anonymous user (only allow him to shorten url and not access dashboard and other things)
            req.user=null;
            return next();
            // this allows request to continue;
        }
        if(!authHeader.startsWith("Bearer ")){
            return next(new AppError("Unauthorized",401));
        }
        const token=authHeader.split(" ")[1];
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