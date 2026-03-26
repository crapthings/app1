import { contextRouter } from '@/lib/orpc/routers/context'
import { deliverablesRouter } from '@/lib/orpc/routers/deliverables'
import { projectsRouter } from '@/lib/orpc/routers/projects'
import { templatesRouter } from '@/lib/orpc/routers/templates'
import { workflowRouter } from '@/lib/orpc/routers/workflow'

export const appRouter = {
  projects: projectsRouter,
  workflow: workflowRouter,
  context: contextRouter,
  deliverables: deliverablesRouter,
  templates: templatesRouter
}
