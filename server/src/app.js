import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import linkController from './controllers/linkController.js'
const app=express()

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

app.get('/:slug',linkController.redirectToOriginal)
app.post('/api/links',linkController.createLink)

export default app