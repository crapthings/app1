import { z } from 'zod'
import { publicProcedure } from '@/lib/orpc/base'
import { projectService } from '@/lib/application/project-service'

export const exportMarkdownProcedure = publicProcedure
  .input(z.object({ projectId: z.string() }))
  .handler(async ({ input }) => {
    const delivery = await projectService.getDeliveryPackage(input.projectId)
    if (!delivery) return null

    return [
      `# ${delivery.project_summary.name}`,
      '',
      delivery.value_proposition.core_message,
      '',
      `## Hero`,
      delivery.landing_page.hero_headline,
      '',
      delivery.landing_page.hero_subheadline
    ].join('\n')
  })
