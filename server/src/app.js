import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import linkController from './controllers/linkController.js'
const app=express()
import validate from './middlewares/validate.js'
import createLinkSchema from './validators/linkValidator.js'
import errorHandler from './middlewares/errorHandler.js'
import AppError from './utils/AppError.js'
import authRoutes from './routes/authRoutes.js'
import cookieParser from 'cookie-parser'

app.use(cookieParser())
app.use(cors({origin:process.env.CLIENT_URL}))
app.use(express.json())

// Health check API to check whether db and backend are working 
app.get('/api/health',(req,res)=>{
    res.status(200).json({
        db:mongoose.connection.readyState===1?'connected':'disconnected',
        uptime:process.uptime()
        // uptime returns how many seconds the server has been running
    })
})
app.post('/api/links',validate(createLinkSchema),linkController.createLink)
app.get('/:slug',linkController.redirectToOriginal)

app.use('/api/auth',authRoutes)

app.use((req,res,next)=>{
    next(new AppError("Route not found",404)) // next forwards it to the next line
})
app.use(errorHandler);
// if the req sent by user doesnt matches any of the above req , it throws an error named route not found to the central error handler

export default app