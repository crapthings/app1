import { z } from 'zod'
import { reviewerProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const approveStepProcedure = reviewerProcedure
  .input(z.object({ projectId: z.string(), stepId: z.string() }))
  .handler(async ({ input, context }) => {
    return projectService.approveProject(input.projectId, context.session.user.id)
  })
