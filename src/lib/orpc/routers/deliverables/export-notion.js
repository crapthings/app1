import { z } from 'zod'
import { publicProcedure } from '@/lib/orpc/base'

export const exportNotionProcedure = publicProcedure
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => {
    return {
      projectId: input.projectId,
      status: 'disabled',
      message: 'Notion sync is disabled in this MVP build.'
    }
  })
