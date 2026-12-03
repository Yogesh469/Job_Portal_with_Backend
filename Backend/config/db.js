import mongoose from "mongoose"

let cached = globalThis.__mongooseConn

if (!cached) {
    cached = globalThis.__mongooseConn = { conn: null, promise: null }
}

const connectDb = async () => {
    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn
    }

    const mongoUri = process.env.Mongo_Url || process.env.MONGO_URL || process.env.MONGODB_URI
    if (!mongoUri) {
        throw new Error("Missing Mongo_Url environment variable")
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(mongoUri, { serverSelectionTimeoutMS: 10000 })
            .then((m) => {
                console.log(`mongoDb connected sucessfully:${m.connection.host}`)
                return m
            })
            .catch((err) => {
                cached.promise = null
                throw err
            })
    }

    cached.conn = await cached.promise
    return cached.conn
}

export default connectDb


