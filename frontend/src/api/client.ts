/**
 * API client module for Cleaners For You
 * Centralizes all backend API endpoints and HTTP methods
 */

// Base URL for the backend API (adjust as needed for your environment)
// You can also set a different URL in a .env file or by updating this constant
const BASE_URL = 'http://localhost:3000/api'

/**
 * Interface for cleaner signup payload
 */
export interface CleanerSignupPayload {
  name: string
  email: string
  phone?: string
  hourlyRate?: number | null
  services: string[]
  notes?: string
}

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  // Cleaner endpoints
  CLEANERS: {
    SIGNUP: `${BASE_URL}/cleaners/signup`,
    LIST: `${BASE_URL}/cleaners`,
    GET: (id: string) => `${BASE_URL}/cleaners/${id}`,
    UPDATE: (id: string) => `${BASE_URL}/cleaners/${id}`,
    DELETE: (id: string) => `${BASE_URL}/cleaners/${id}`
  },
  // Add more endpoint groups as needed (e.g., JOBS, AUTH, etc.)
}

/**
 * Submit cleaner signup form
 * @param payload - CleanerSignupPayload object
 * @returns Promise resolving to the response from the backend
 */
export async function submitCleanerForm(payload: CleanerSignupPayload): Promise<any> {
  try {
    const response = await fetch(API_ENDPOINTS.CLEANERS.SIGNUP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to submit cleaner form')
    }

    const data = await response.json()
    return data
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error submitting cleaner form:', err)
    throw err
  }
}

/**
 * Get all cleaners (optional utility)
 * @returns Promise resolving to the list of cleaners
 */
export async function getCleaners(): Promise<any> {
  try {
    const response = await fetch(API_ENDPOINTS.CLEANERS.LIST, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch cleaners')
    }

    const data = await response.json()
    return data
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error fetching cleaners:', err)
    throw err
  }
}
