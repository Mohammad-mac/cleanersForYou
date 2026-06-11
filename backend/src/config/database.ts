
import mongoose from 'mongoose'
import { logger } from './logger'

// Use the connection string provided. It can be overridden via process.env.MONGO_URI.
const DEFAULT_MONGO = 'mongodb+srv://chohanm:printer2126@cluster0.xpirlgz.mongodb.net/'

export const DB = {
  uri: process.env.MONGO_URI || DEFAULT_MONGO,
  options: {
    // Mongoose will apply reasonable defaults; keep this object for any tuned options.
    // Note: some older options like `useNewUrlParser` are no longer required in newer Mongoose.
  } as mongoose.ConnectOptions
}

/**
 * Connect to MongoDB using mongoose. This is async and will throw on failure.
 */
export async function connectDB(): Promise<typeof mongoose> {
  try {
    logger.info(`Connecting to MongoDB at ${DB.uri}`)
    const conn = await mongoose.connect(DB.uri, DB.options)
    logger.info(`MongoDB connected: ${conn.connection.host}`)
    return mongoose
  } catch (err) {
    logger.error('MongoDB connection error: ' + (err as Error).message)
    throw err
  }
}

export default DB