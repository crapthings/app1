import { RPCHandler } from '@orpc/server/fetch'
import { appRouter } from '@/lib/orpc/routers'
import { createORPCContext } from '@/lib/orpc/context'

const handler = new RPCHandler(appRouter, {
  interceptors: [
    async ({ next }) => {
      try {
        return await next()
      } catch (error) {
        console.error('[oRPC]', error)
        throw error
      }
    }
  ]
})

async function handleRequest (request) {
  const { response } = await handler.handle(request, {
    prefix: '/api/orpc',
    context: await createORPCContext(request)
  })

  return response ?? new Response('Not found', { status: 404 })
}

export const GET = handleRequest
export const POST = handleRequest
