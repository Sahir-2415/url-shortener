import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import linkController from './controllers/linkController.js'
const app=express()
import validate from './middlewares/validate.js'
import {createLinkSchema,updateExpirySchema} from './validators/linkValidator.js'
import errorHandler from './middlewares/errorHandler.js'
import AppError from './utils/AppError.js'
import authRoutes from './routes/authRoutes.js'
import cookieParser from 'cookie-parser'
import {requireAuth} from './middlewares/requireAuth.js'
import { optionalAuth } from './middlewares/optionalAuth.js'
import { optional } from 'zod'

app.use(cookieParser())
app.use(cors({origin:process.env.CLIENT_URL,credentials:true}))
// credentials:true tells browser that frontend is allowed to make credentialed request to the backend
app.use(express.json())

// Health check API to check whether db and backend are working 
app.get('/api/health',(req,res)=>{
    res.status(200).json({
        db:mongoose.connection.readyState===1?'connected':'disconnected',
        uptime:process.uptime()
        // uptime returns how many seconds the server has been running
    })
})
app.post('/api/links',optionalAuth,validate(createLinkSchema),linkController.createLink)
// why this order? - optionalAuth identifies user , if logged in , validate checks the submitted URL data and createLink saves the link with the correct owner
app.get('/:slug',linkController.redirectToOriginal)

//Testing protected route - requireAuth

// app.get('/api/test-auth',requireAuth,(req,res)=>{
//     res.json({
//         message:"Authenticated successfully",
//         user:req.user
//     })
// })
// app.get('/api/test-optional-auth',optionalAuth,(req,res)=>{
//     res.status(200).json({
//         message:"Request Allowed",
//         user:req.user
//     })
// })

app.use('/api/auth',authRoutes)

app.get('/api/links/my-links',requireAuth,linkController.getMyLinks);

app.delete('/api/links/delete-link/:id',requireAuth,linkController.deleteLink)

app.patch('/api/links/:id/expiry',requireAuth,validate(updateExpirySchema),linkController.updateLinkExpiry)

app.use((req,res,next)=>{
    next(new AppError("Route not found",404)) // next forwards it to the next line
})
app.use(errorHandler);
// if the req sent by user doesnt matches any of the above req , it throws an error named route not found to the central error handler

export default app