import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

export const NODE_ENV = process.env.NODE_ENV || 'development'
export const PORT = Number(process.env.PORT || 3000)

export const isProduction = NODE_ENV === 'production'
export const isDevelopment = NODE_ENV === 'development'