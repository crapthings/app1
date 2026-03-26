import { createProjectProcedure } from '@/lib/orpc/routers/projects/create-project'
import { getProjectByIdProcedure } from '@/lib/orpc/routers/projects/get-project-by-id'
import { getProjectTimelineProcedure } from '@/lib/orpc/routers/projects/get-project-timeline'
import { listProjectsProcedure } from '@/lib/orpc/routers/projects/list-projects'

export const projectsRouter = {
  create: createProjectProcedure,
  list: listProjectsProcedure,
  getById: getProjectByIdProcedure,
  getTimeline: getProjectTimelineProcedure
}
