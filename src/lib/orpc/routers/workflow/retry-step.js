import { z } from 'zod'
import { editableProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const retryStepProcedure = editableProcedure
  .input(z.object({ projectId: z.string(), stepId: z.string() }))
  .handler(async ({ input }) => {
    return projectService.runProjectWorkflow(input.projectId)
  })
