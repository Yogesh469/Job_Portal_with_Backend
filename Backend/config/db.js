import mongoose from "mongoose"

const connectDb=async()=>{
    if (mongoose.connection.readyState >= 1) return
    const conn= await mongoose.connect(process.env.Mongo_Url)

    console.log(`mongoDb connected sucessfully:${conn.connection.host}`)



}

export default connectDb


