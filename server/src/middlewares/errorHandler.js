// Central Error Handler - made so that every controller doesnt have to pass its error message , 15 controllers = 15 error messages
// Central controller will recieve errors from controller and middlewares , it will check if it is an AppError if yes it uses the message and status code , not then logs the error and return a generic 500 response

import AppError from "../utils/AppError.js";

const errorHandler=(err,req,res,next)=>{
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            error:{
                message:err.message,
                ...(err.details && {details:err.details}) // only adds details to response only when details exist
            }
        });
    }
    // For syntax error ie. bad request by user -> done to not give a generic 500 response
    if(err instanceof SyntaxError && err.status===400 && "body" in err){
        return res.status(400).json({
            error:{
                message:"Invalid JSON format"
            }
        })
    }
    console.log(err);
    return res.status(500).json({
        error:{
            message:"Internal Server error"
        }
    })
}

export default errorHandler;