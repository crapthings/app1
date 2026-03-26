import { z } from 'zod'
import { reviewerProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const approveProposalProcedure = reviewerProcedure
  .input(z.object({ projectId: z.string(), proposalId: z.string() }))
  .handler(async ({ input, context }) => {
    return projectService.approveProject(input.projectId, context.session.user.id)
  })
