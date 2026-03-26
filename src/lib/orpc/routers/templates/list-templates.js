import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const listTemplatesProcedure = publicProcedure.handler(async () => {
  return projectService.getTemplates()
})
