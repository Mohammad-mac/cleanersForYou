import { Router } from 'express'
import { createCleaner } from '../controllers/cleanerController'

const router = Router()

// POST /api/cleaners/signup
router.post('/signup', createCleaner)

export default router
