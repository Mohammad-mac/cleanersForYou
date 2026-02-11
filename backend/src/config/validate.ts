/**
 * Simple environment validation helper
 * Call `validateEnv()` at application startup to fail fast when required
 * environment variables are missing.
 */

export function validateEnv(): void {
  const required = ['PORT', 'MONGO_URI', 'JWT_SECRET']
  const missing = required.filter((k) => !process.env[k])
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.error('Missing required environment variables:', missing.join(', '))
    throw new Error('Missing required environment variables: ' + missing.join(', '))
  }
}

export default validateEnv
