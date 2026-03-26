import { exportMarkdownProcedure } from '@/lib/orpc/routers/deliverables/export-markdown'
import { exportNotionProcedure } from '@/lib/orpc/routers/deliverables/export-notion'
import { getDeliveryPackageProcedure } from '@/lib/orpc/routers/deliverables/get-delivery-package'

export const deliverablesRouter = {
  getDeliveryPackage: getDeliveryPackageProcedure,
  exportMarkdown: exportMarkdownProcedure,
  exportNotion: exportNotionProcedure
}
