// Our Own error class that carries 3 things , message - what went wrong , statusCode- HTTP status , details - optional info
// Error is a built in class in js
class AppError extends Error{
    constructor(message,statusCode,details=null){
        super(message);
        this.statusCode=statusCode;
        this.details=details
    }
}
export default AppError;