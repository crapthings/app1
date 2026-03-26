import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const listProjectsProcedure = publicProcedure.handler(async () => {
  return projectService.getProjects()
})
