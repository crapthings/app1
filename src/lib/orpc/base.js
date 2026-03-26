import { ORPCError, os } from '@orpc/server'
import { canApprove, canEdit } from '@/lib/domain/access'

const o = os.$context()

const timingMiddleware = o.middleware(async ({ next, path }) => {
  const startedAt = Date.now()

  try {
    return await next()
  } finally {
    console.log(`[oRPC] ${path} ${Date.now() - startedAt}ms`)
  }
})

export const publicProcedure = o.use(timingMiddleware)

export const editableProcedure = publicProcedure.use(({ context, next }) => {
  if (!canEdit(context.session)) {
    throw new ORPCError('UNAUTHORIZED', {
      message: 'Editing requires an owner, editor or reviewer session.'
    })
  }

  return next()
})

export const reviewerProcedure = publicProcedure.use(({ context, next }) => {
  if (!canApprove(context.session)) {
    throw new ORPCError('FORBIDDEN', {
      message: 'Approving or rejecting requires reviewer access.'
    })
  }

  return next()
})
