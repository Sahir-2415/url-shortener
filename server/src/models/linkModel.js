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
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        // ObjectId - stores the user's MongoDB ID
        ref:'User',
        //establishes a reference to User Model
        default:null,
        //anonymous links have no owner
        index:true
        // makes searching links by userID more efficient
    }
},{
    timestamps:true
})

const linkModel=mongoose.model('Link',linkSchema);

export default linkModel;