import { z } from 'zod'
import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const getTemplateByKeyProcedure = publicProcedure
  .input(z.object({ templateKey: z.string() }))
  .handler(async ({ input }) => {
    const templates = await projectService.getTemplates()
    return templates.find(template => template.key === input.templateKey) || null
  })
