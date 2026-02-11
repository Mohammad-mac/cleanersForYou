/**
 * JWT configuration
 * Exports secret and expire settings used by auth middleware/services
 */

export const JWT = {
  secret: process.env.JWT_SECRET || 'please_change_me',
  expiresIn: process.env.JWT_EXPIRES_IN || '7d'
}

export default JWT
