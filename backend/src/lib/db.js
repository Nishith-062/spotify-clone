import mongoose from 'mongoose'

export const connectDB=async()=>{
    try {

        const conn= await mongoose.connect(process.env.MONGODB_URI)
        
        
        console.log(`connected to MOngoDB ${ conn.connection.host}`);
        
    } catch (error) {

        console.log("Failed to connect to MongoDBJ",error);
        process.exit(1)
        
        
    }
}