import mongoose from 'mongoose';
export async function connectDB(uri){
    if(!uri){
        throw new Error('Mongo URI is not set')
    }
    await mongoose.connect(uri);
        console.log('Mongo uri is connected')
}

