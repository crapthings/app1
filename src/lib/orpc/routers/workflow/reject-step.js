import { z } from 'zod'
import { reviewerProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const rejectStepProcedure = reviewerProcedure
  .input(z.object({ projectId: z.string(), stepId: z.string(), note: z.string().min(4) }))
  .handler(async ({ input, context }) => {
    return projectService.rejectProject(input.projectId, input.note, context.session.user.id)
  })
