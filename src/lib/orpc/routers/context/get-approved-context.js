import { z } from 'zod'
import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const getApprovedContextProcedure = publicProcedure
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => {
    return projectService.getApprovedContext(input.projectId)
  })
