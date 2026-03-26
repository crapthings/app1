import { auth } from '@/lib/auth/auth'

export async function createORPCContext (request) {
  let session = null

  try {
    session = await auth.api.getSession({
      headers: request.headers
    })
  } catch (error) {
    console.warn('[orpc:session]', error?.message || error)
  }

  session = normalizeSession(session)

  return {
    session,
    request
  }
}

function normalizeSession (session) {
  const shouldUseDemo =
    process.env.NODE_ENV !== 'production' &&
    process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH !== 'false'

  if (!session && shouldUseDemo) {
    return createDemoSession()
  }

  if (session?.user && !session.user.role && shouldUseDemo) {
    return {
      ...session,
      user: {
        ...session.user,
        role: 'reviewer'
      }
    }
  }

  return session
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
