import { createORPCClient, onError } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'

function resolveORPCUrl () {
  if (typeof window !== 'undefined') {
    return new URL('/api/orpc', window.location.origin).toString()
  }

  return process.env.NEXT_PUBLIC_APP_URL || process.env.BETTER_AUTH_URL || 'http://localhost:3000/api/orpc'
}

const link = new RPCLink({
  url: resolveORPCUrl(),
  interceptors: [
    onError((error) => {
      console.error('[oRPC client]', error)
    })
  ]
})

export const rpcClient = createORPCClient(link)
