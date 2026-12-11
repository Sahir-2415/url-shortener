import mongoose from 'mongoose'

const linkSchema=new mongoose.Schema({
    slug:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    originalUrl:{
        type:String,
        required:true
    },
    expiresAt:{
        type:Date,
        default:null
    }
},{
    timestamps:true
})

const linkModel=mongoose.model('Link',linkSchema);

export default linkModel;