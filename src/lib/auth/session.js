import { headers } from 'next/headers'
import { auth } from '@/lib/auth/auth'

export async function getSessionSafe () {
  try {
    const headerStore = await headers()
    const session = await auth.api.getSession({
      headers: headerStore
    })

    if (session?.user && !session.user.role && shouldUseDemoAuth()) {
      return {
        ...session,
        user: {
          ...session.user,
          role: 'reviewer'
        }
      }
    }

    if (session) return session
  } catch (error) {
    console.warn('[auth:getSessionSafe]', error?.message || error)
  }

  if (shouldUseDemoAuth()) {
    return createDemoSession()
  }

  return null
}

function shouldUseDemoAuth () {
  return process.env.NODE_ENV !== 'production' && process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH !== 'false'
}

function createDemoSession () {
  return {
    user: {
      id: 'demo-reviewer',
      name: 'Demo Reviewer',
      email: 'demo@aicompanyos.local',
      role: 'reviewer'
    },
    session: {
      id: 'demo-session'
    }
  }
}
