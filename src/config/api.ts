// Universal API configuration for NSUT Campus Genie
// This file centralizes all API endpoint configurations

interface EndpointsConfig {
  SEND: string
  HEALTH: string
  CONTACT: string
  FEEDBACK: string
  NEWSLETTER: string
}

interface EmailBackendConfig {
  DEVELOPMENT: string
  PRODUCTION: string
  ENDPOINTS: EndpointsConfig
}

interface APIConfig {
  EMAIL_BACKEND: EmailBackendConfig
  IS_DEVELOPMENT: () => boolean
  getEmailBackendURL: () => string
  getEndpointURL: (endpoint: string) => string
}

const API_CONFIG: APIConfig = {
  // Email Backend Configuration
  EMAIL_BACKEND: {
    DEVELOPMENT: 'http://localhost:3001',
    PRODUCTION: 'https://nsut-genie-email-backend.onrender.com',
    ENDPOINTS: {
      SEND: '/send',
      HEALTH: '/health',
      CONTACT: '/contact',
      FEEDBACK: '/feedback',
      NEWSLETTER: '/newsletter'
    }
  },

  // Get current environment
  IS_DEVELOPMENT: () => {
    if (typeof window !== 'undefined') {
      return window.location.hostname === 'localhost' || 
             window.location.hostname === '127.0.0.1' ||
             window.location.hostname.includes('localhost')
    }
    // For server-side or when window is not available, assume production
    return false
  },

  // Get base URL based on environment
  getEmailBackendURL: () => {
    return API_CONFIG.IS_DEVELOPMENT() 
      ? API_CONFIG.EMAIL_BACKEND.DEVELOPMENT 
      : API_CONFIG.EMAIL_BACKEND.PRODUCTION
  },

  // Get full endpoint URL
  getEndpointURL: (endpoint: string) => {
    const baseURL = API_CONFIG.getEmailBackendURL()
    const endpointKey = endpoint.toUpperCase() as keyof EndpointsConfig
    const endpointPath = API_CONFIG.EMAIL_BACKEND.ENDPOINTS[endpointKey] || endpoint
    return `${baseURL}${endpointPath}`
  }
}

// Extend window type for global access
declare global {
  interface Window {
    API_CONFIG: APIConfig
  }
}

// Make available globally in browser
if (typeof window !== 'undefined') {
  window.API_CONFIG = API_CONFIG
}

export default API_CONFIG
