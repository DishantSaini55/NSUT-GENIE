// Environment configuration for NSUT Campus Genie
interface EnvironmentConfig {
  API_BASE_URL: string
  FRONTEND_URL: string
}

interface Config {
  development: EnvironmentConfig
  production: EnvironmentConfig
}

const config: Config = {
  development: {
    API_BASE_URL: 'http://localhost:3001',
    FRONTEND_URL: 'http://localhost:3000'
  },
  production: {
    API_BASE_URL: 'https://nsut-genie-email-backend.onrender.com',
    FRONTEND_URL: 'https://nsut-genie.netlify.app'
  }
}

// Simple environment detection based on hostname
const isProduction = typeof window !== 'undefined' 
  ? !window.location.hostname.includes('localhost')
  : true

const environment: keyof Config = isProduction ? 'production' : 'development'

export default config[environment]
