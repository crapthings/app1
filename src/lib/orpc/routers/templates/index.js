import { getTemplateByKeyProcedure } from '@/lib/orpc/routers/templates/get-template-by-key'
import { listTemplatesProcedure } from '@/lib/orpc/routers/templates/list-templates'

export const templatesRouter = {
  listTemplates: listTemplatesProcedure,
  getTemplateByKey: getTemplateByKeyProcedure
}
