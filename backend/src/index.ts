import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import bodyParser from 'body-parser'
import cleanersRouter from './routes/cleaners'
import { validateEnv } from './config/validate'
import { connectDB } from './config/database'
import { PORT } from './config'
import { logger } from './config/logger'

async function start(): Promise<void> {
  // validate env early
  try {
    validateEnv()
  } catch (err) {
    // validation already logs/throws
    process.exit(1)
  }

  const app = express()

  // basic middleware
  app.use(helmet())
  app.use(cors())
  app.use(bodyParser.json())

  // routes
  app.use('/api/cleaners', cleanersRouter)

  // health
  app.get('/health', (_req, res) => res.json({ ok: true }))

  // connect to DB then start server
  try {
    await connectDB()
  } catch (err) {
    logger.error('Failed to connect to DB, exiting')
    process.exit(1)
  }

  app.listen(PORT, () => {
    logger.info(`Server listening on port ${PORT}`)
  })
}

start().catch((err) => {
  // top-level catch
  logger.error('Fatal error during startup: ' + (err as Error).message)
  process.exit(1)
})
