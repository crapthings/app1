import { betterAuth } from 'better-auth'

const secret = process.env.BETTER_AUTH_SECRET || 'development-secret-key-for-ai-company-os'

export const auth = betterAuth({
  appName: 'AI Company OS',
  baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:3000',
  secret,
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24,
      refreshCache: true
    }
  }
})
