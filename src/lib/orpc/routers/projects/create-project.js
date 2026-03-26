import { z } from 'zod'
import { editableProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

const inputSchema = z.object({
  name: z.string().min(1),
  customerName: z.string().optional(),
  goal: z.string().min(1),
  productName: z.string().min(1),
  websiteUrl: z.string().optional().or(z.literal('')),
  oneLiner: z.string().min(1),
  targetAudience: z.string().min(1),
  competitors: z.array(z.string()).default([]),
  constraints: z.array(z.string()).default([]),
  requestedDeliverables: z.array(z.string()).default([])
})

export const createProjectProcedure = editableProcedure
  .input(inputSchema)
  .handler(async ({ input, context }) => {
    return projectService.createProject(input, context.session.user.id)
  })
