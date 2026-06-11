import { Request, Response } from 'express'
import Cleaner from '../models/Cleaner'
import { logger } from '../config/logger'

export async function createCleaner(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, phone, hourlyRate, services, notes } = req.body

    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' })
      return
    }

    // Build and persist
    const cleaner = new Cleaner({
      name,
      email,
      phone,
      hourlyRate: hourlyRate ?? null,
      services: Array.isArray(services) ? services : [],
      notes
    })

    const saved = await cleaner.save()
    // Remove internal fields if you want before returning
    res.status(201).json({ id: saved._id, name: saved.name, email: saved.email })
  } catch (err) {
    // handle duplicate key (email) error gracefully
    // Mongoose duplicate key code is 11000
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const e: any = err
    if (e && e.code === 11000) {
      res.status(409).json({ error: 'Email already registered' })
      return
    }
    logger.error('createCleaner error: ' + (err as Error).message)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export default { createCleaner }
