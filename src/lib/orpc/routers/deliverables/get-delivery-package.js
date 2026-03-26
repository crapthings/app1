import { z } from 'zod'
import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const getDeliveryPackageProcedure = publicProcedure
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => {
    return projectService.getDeliveryPackage(input.projectId)
  })
