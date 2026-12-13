import AppError from "../utils/AppError.js";
const validate=(schema)=>{ // in this line means , validate function gets the rules that we need to check
    return(req,res,next)=>{
        const result=schema.safeParse(req.body); // checks the input of the user against the rules provided by the user (sees if req.body passes through the rules mentioned in the schema (linkValidator.js))
        if(result.success==false){
            const errors=result.error.issues.map((issue)=>({
                field:issue.path.join('.'),
                message:issue.message
            }))
            // return res.status(400).json({
            // message: "Validation failed",
            // errors
            // });
            return next(new AppError("Validation Failed",400,errors))
            // instead of making a own error , we pass it as an AppError to central handler
        }
        req.body=result.data;
        next()
    }
}

export default validate