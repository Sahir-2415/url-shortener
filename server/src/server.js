import dotenv from 'dotenv'
import app from './app.js'
import {connectDB} from './config/db.js'
dotenv.config()
const PORT=process.env.PORT || 5000


try{
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`)
    })
}catch(err){
    console.log("Failed to start the server:",err.message);
    process.exit(1);
}